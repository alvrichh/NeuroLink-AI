"""IS-02: leave-one-subject-out evaluation of the unchanged IS-01 pipeline.

Stages (each explicit):
  fetch     download -> verify -> extract features -> delete raw, one file at a time
  audit     event/trial counts for every file; no model is fitted
  evaluate  the frozen analysis; nothing is printed or written until it finishes

Feature extraction, the model, scoring and the permutation shuffle are imported
from experiments/is01/baseline.py, which is not modified.
"""
import argparse
from collections import Counter
import hashlib
import importlib.metadata
import json
import os
from pathlib import Path
import platform
import subprocess
import sys
import tempfile
import time
import urllib.request

for name in ('OPENBLAS_NUM_THREADS', 'OMP_NUM_THREADS', 'MKL_NUM_THREADS'):
    os.environ.setdefault(name, '1')

from joblib import Parallel, delayed
import numpy as np
from sklearn.dummy import DummyClassifier
from sklearn.metrics import balanced_accuracy_score

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'is01'))
import baseline  # noqa: E402
from download import verify  # noqa: E402

LOCK = HERE / 'dataset-lock.json'
LABELS = baseline.LABELS
SEED = 20261210
REHEARSAL_SEED = 7
FEATURES = ('eeg', 'eog', 'emg', 'cue_eeg', 'qc')
# Authors' documented correction, see dataset-lock.json notes.
S03_FILE = 'sub-03/ses-01/eeg/sub-03_ses-01_task-innerspeech_eeg.bdf'
S03_FILE_NOTE = 'second inner-speech block of sub-03/ses-01 -> visualized'


def cache_path(cache, entry):
    return cache / (Path(entry['path']).name.replace('.bdf', '.npz'))


def fetch(data_dir, cache, keep_raw=False):
    """One file at a time so the 19.6 GB raw subset never sits on disk at once."""
    cache.mkdir(parents=True, exist_ok=True)
    for entry in json.loads(LOCK.read_text())['files']:
        target = cache_path(cache, entry)
        if target.exists():
            continue
        path = data_dir / entry['path']
        if not path.exists():
            path.parent.mkdir(parents=True, exist_ok=True)
            partial = path.with_suffix('.partial')
            print(f"Downloading {entry['path']} ({entry['bytes']} bytes)", flush=True)
            with urllib.request.urlopen(entry['url'], timeout=120) as source, partial.open('wb') as out:
                while chunk := source.read(4 * 1024 * 1024):
                    out.write(chunk)
            verify(partial, entry)
            partial.replace(path)
        # Reuse the IS-01 extractor unchanged by pointing it at a one-file lock.
        with tempfile.TemporaryDirectory() as tmp:
            single = Path(tmp) / 'lock.json'
            single.write_text(json.dumps(dict(files=[entry])))
            original, baseline.LOCK = baseline.LOCK, single
            try:
                rows, audit, channels = baseline.extract(data_dir)
            finally:
                baseline.LOCK = original
        arrays = {name: np.stack([r[name] for r in rows]) for name in FEATURES}
        temporary = target.with_suffix('.tmp.npz')
        np.savez(temporary, y=np.array([r['y'] for r in rows]), block=np.array([r['block'] for r in rows]),
                 condition=np.array([r['condition'] for r in rows]), cue=np.array([r['cue'] for r in rows]),
                 audit=json.dumps(audit[0]), channels=json.dumps(channels), md5=entry['md5'], **arrays)
        temporary.replace(target)
        if not keep_raw:
            path.unlink()
        print(f"Cached features for {entry['path']}", flush=True)


def apply_subject3_correction(path, condition, block):
    """Relabel the trials the authors report as visualized instead of inner speech.

    The authors give them as rows 80-119 of their 200-row events table for
    sub-03/ses-01: rows 0-39 pronounced, 40-79 first inner-speech block,
    80-119 second inner-speech block. Their table reconstructs a trial whose
    start marker is missing; here that trial is excluded, so row numbers shift.
    The same trials are therefore selected as "the second inner-speech block",
    and the file is refused unless its block structure is the documented one.
    """
    if path != S03_FILE:
        return condition, 0
    condition = condition.copy()
    runs = []
    for c, b in zip(condition.tolist(), block.tolist()):
        if not runs or runs[-1][:2] != [c, b]:
            runs.append([c, b, 0])
        runs[-1][2] += 1
    order = [r[0] for r in runs]
    sizes = [r[2] for r in runs]
    if order != ['pronounced', 'inner', 'inner', 'visualized', 'visualized'] \
            or sizes[0] != 40 or not all(39 <= n <= 40 for n in sizes) or sum(sizes) < 199:
        raise ValueError('sub-03/ses-01 does not match the structure of the documented correction')
    selected = (condition == 'inner') & (block == runs[2][1])
    condition[selected] = 'visualized'
    return condition, int(selected.sum())


def load(cache):
    """Rows for every locked file, in lock order. Fails if any file is missing."""
    rows, audit, channels = [], [], None
    for entry in json.loads(LOCK.read_text())['files']:
        with np.load(cache_path(cache, entry)) as z:
            if str(z['md5']) != entry['md5']:
                raise ValueError(f"Cache does not match lock: {entry['path']}")
            order = json.loads(str(z['channels']))
            if channels is not None and order != channels:
                raise ValueError('Channel order differs between recordings')
            channels = order
            subject, session = Path(entry['path']).parts[:2]
            condition, corrected = apply_subject3_correction(entry['path'], z['condition'], z['block'])
            item = json.loads(str(z['audit']))
            item['counts_after_documented_correction'] = dict(Counter(
                f"{c}/{LABELS[y]}" for c, y in zip(condition.tolist(), z['y'].tolist())))
            item['trials_relabelled'] = corrected
            audit.append(item)
            for i in range(len(z['y'])):
                rows.append(dict(y=int(z['y'][i]), block=int(z['block'][i]), condition=str(condition[i]),
                                 subject=subject, session=session, uid=f"{subject}/{session}/{int(z['cue'][i])}",
                                 **{name: z[name][i] for name in FEATURES}))
    if len({r['uid'] for r in rows}) != len(rows):
        raise ValueError('Duplicate original trials')
    return rows, audit, channels


def audit_summary(audit):
    by_condition = Counter()
    for item in audit:
        for key, value in item['counts_after_documented_correction'].items():
            by_condition[key.split('/')[0]] += value
    return dict(files=len(audit), accepted=sum(a['accepted'] for a in audit),
                rejected=dict(sum((Counter(a['rejected']) for a in audit), Counter())),
                trials_relabelled=sum(a['trials_relabelled'] for a in audit), by_condition=dict(by_condition))


def _null_score(X, shuffled, folds):
    values = []
    for train, test in folds:
        clf = baseline.model().fit(X[train], shuffled[train])
        values.append(balanced_accuracy_score(shuffled[test], clf.predict(X[test])))
    return float(np.mean(values))


def standardize_within(X, groups):
    """Exploratory only: z-score each participant with their own unlabeled statistics."""
    out = np.empty_like(X, dtype=float)
    for group in np.unique(groups):
        idx = groups == group
        scale = X[idx].std(axis=0)
        out[idx] = (X[idx] - X[idx].mean(axis=0)) / np.where(scale > 0, scale, 1.0)
    return out


def evaluate(rows, feature, permutations=0, seed=SEED, jobs=1, within_subject_standardization=False,
             artifact_sensitivity=False):
    X = np.stack([r[feature] for r in rows]).astype(float)
    qc = np.stack([r['qc'] for r in rows])
    y = np.array([r['y'] for r in rows])
    groups = np.array([r['subject'] for r in rows])
    strata = np.array([f"{r['subject']}/{r['session']}/{r['block']}" for r in rows])
    if within_subject_standardization:
        X = standardize_within(X, groups)
    folds = list(baseline.split_indices(y, groups))
    prediction, majority = np.zeros_like(y), np.zeros_like(y)
    probability = np.zeros((len(y), 4))
    reports = []
    for train, test in folds:
        clf = baseline.model().fit(X[train], y[train])
        prediction[test], probability[test] = clf.predict(X[test]), clf.predict_proba(X[test])
        majority[test] = DummyClassifier(strategy='most_frequent').fit(X[train], y[train]).predict(X[test])
        report = dict(held_out=str(groups[test[0]]), all_trials=baseline.scores(y[test], prediction[test]))
        if artifact_sensitivity:
            good_train, good_test = baseline.artifact_indices(qc, train, test)
            clean = dict(status='not_estimable_missing_classes', n=int(len(good_test)))
            if set(y[good_train]) == set(range(4)) and set(y[good_test]) == set(range(4)):
                clean = baseline.scores(y[good_test], baseline.model().fit(X[good_train], y[good_train]).predict(X[good_test]))
            report.update(artifact_sensitivity=clean, retained_train=int(len(good_train)),
                          total_train=int(len(train)), coverage=float(len(good_test) / len(test)))
        reports.append(report)
    observed = float(np.mean([f['all_trials']['balanced_accuracy'] for f in reports]))
    # All shuffles are drawn in order from one generator before any fit, so the
    # result does not depend on how the fits are distributed over processes.
    rng = np.random.default_rng(seed)
    shuffles = [baseline.shuffle_within(y, strata, rng) for _ in range(permutations)]
    null = Parallel(n_jobs=jobs)(delayed(_null_score)(X, s, folds) for s in shuffles)
    return dict(pooled=baseline.scores(y, prediction, probability), majority=baseline.scores(y, majority),
                folds=reports, mean_participant_balanced_accuracy=observed,
                permutation=dict(n=permutations, statistic='unweighted mean of per-participant balanced accuracy',
                                 null_mean=float(np.mean(null)) if null else None,
                                 null_quantile_95=float(np.quantile(null, .95)) if null else None,
                                 p_value=float((1 + np.sum(np.array(null) >= observed)) / (1 + len(null))) if null else None))


TESTED = ('inner/eeg', 'inner/eog', 'inner/emg', 'inner/cue_eeg')


def analyse(rows, permutations, control_permutations, seed, jobs):
    inner = [r for r in rows if r['condition'] == 'inner']
    experiments = {}
    for name in TESTED:
        experiments[name] = evaluate(inner, name.split('/')[1],
                                     permutations if name == 'inner/eeg' else control_permutations, seed, jobs,
                                     artifact_sensitivity=name == 'inner/eeg')
    for condition in ('pronounced', 'visualized'):
        experiments[f'{condition}/eeg'] = evaluate([r for r in rows if r['condition'] == condition], 'eeg')
    experiments['sensitivity/inner_eeg_without_sub-03'] = evaluate([r for r in inner if r['subject'] != 'sub-03'], 'eeg')
    experiments['exploratory/inner_eeg_within_participant_standardization'] = evaluate(
        inner, 'eeg', within_subject_standardization=True)
    return experiments


def run(cache, output, permutations, control_permutations, jobs, rehearsal):
    if permutations < 1 or control_permutations < 1:
        raise ValueError('permutations must be positive')
    if output.exists():
        raise SystemExit(f'{output} exists: IS-02 is executed once; refusing to overwrite')
    rows, audit, channels = load(cache)
    seed = SEED
    if rehearsal:
        # Destroy every label-feature relation before anything is scored.
        seed = REHEARSAL_SEED
        rng = np.random.default_rng(REHEARSAL_SEED)
        strata = np.array([f"{r['subject']}/{r['session']}/{r['condition']}/{r['block']}" for r in rows])
        shuffled = baseline.shuffle_within(np.array([r['y'] for r in rows]), strata, rng)
        for row, label in zip(rows, shuffled):
            row['y'] = int(label)
    started = time.time()
    experiments = analyse(rows, permutations, control_permutations, seed, jobs)
    report = dict(
        status='REHEARSAL_SHUFFLED_LABELS_NOT_A_RESULT' if rehearsal else 'REAL_EEG_EXECUTED',
        seed=seed, dataset=json.loads(LOCK.read_text()),
        software={p: importlib.metadata.version(p) for p in ['numpy', 'scipy', 'scikit-learn', 'mne', 'joblib']},
        python=platform.python_version(),
        git_head_at_execution=subprocess.check_output(['git', 'rev-parse', 'HEAD'], text=True).strip(),
        git_working_tree_dirty=bool(subprocess.check_output(['git', 'status', '--porcelain'], text=True).strip()),
        source_sha256={p.name: hashlib.sha256(p.read_bytes()).hexdigest()
                       for p in (Path(__file__), HERE.parent / 'is01' / 'baseline.py')},
        labels=LABELS, audit_summary=audit_summary(audit), audit=audit, channels=channels,
        experiments=experiments, runtime_seconds=round(time.time() - started, 1),
        scope='Leave-one-subject-out on ten participants of one public dataset; four instructed words; '
              'no new recordings, no intent detection, no spontaneous thought decoding',
        config=dict(action_window_seconds=[.5, 2.5], cue_window_seconds=[.05, .45], eeg_bands_hz=[[4, 8], [8, 13], [13, 30]],
                    model='StandardScaler + balanced LogisticRegression C=1', tuning='none', alpha=0.05,
                    primary='inner/eeg', tested_controls=list(TESTED[1:])))
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(report, indent=2, allow_nan=False) + '\n')
    print(f'Aggregate report: {output} ({report["runtime_seconds"]} s)', flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('stage', choices=['fetch', 'audit', 'evaluate'])
    parser.add_argument('--data-dir', type=Path, default=Path('data/ds003626'))
    parser.add_argument('--cache', type=Path, default=Path('data/is02/features'))
    parser.add_argument('--output', type=Path, default=Path('runs/is02/aggregate.json'))
    parser.add_argument('--permutations', type=int, default=999)
    parser.add_argument('--control-permutations', type=int, default=199)
    parser.add_argument('--jobs', type=int, default=1)
    parser.add_argument('--keep-raw', action='store_true')
    parser.add_argument('--rehearsal', action='store_true', help='shuffle all labels first; timing and bug check only')
    args = parser.parse_args()
    if args.stage == 'fetch':
        fetch(args.data_dir, args.cache, args.keep_raw)
    elif args.stage == 'audit':
        _, audit, _ = load(args.cache)
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(json.dumps(dict(summary=audit_summary(audit), files=audit), indent=2) + '\n')
        print(json.dumps(audit_summary(audit), indent=2))
    else:
        run(args.cache, args.output, args.permutations, args.control_permutations, args.jobs, args.rehearsal)
