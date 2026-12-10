"""Synthetic software checks only. These are NOT EEG performance evidence."""
import sys
from pathlib import Path

import numpy as np
import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import run


def rows(subjects=4, per_class=6, signal=0.0, seed=0):
    rng = np.random.default_rng(seed)
    out = []
    for s in range(subjects):
        for session in ('ses-01', 'ses-02'):
            for y in range(4):
                for k in range(per_class):
                    x = rng.normal(size=8) + s * 5  # large participant offset
                    x[y] += signal
                    out.append(dict(y=y, block=1, condition='inner', subject=f'sub-{s:02d}', session=session,
                                    uid=f'{s}/{session}/{y}/{k}', eeg=x, eog=x[:2], emg=x[:2], cue_eeg=x,
                                    qc=np.abs(x[:3])))
    return out


def test_folds_hold_out_whole_participants():
    data = rows()
    y = np.array([r['y'] for r in data]); groups = np.array([r['subject'] for r in data])
    folds = list(run.baseline.split_indices(y, groups))
    assert len(folds) == 4
    for train, test in folds:
        assert len(set(groups[test])) == 1 and not set(groups[train]) & set(groups[test])


def test_statistic_is_unweighted_participant_mean():
    result = run.evaluate(rows(signal=6.0), 'eeg', permutations=9, seed=1)
    scores = [f['all_trials']['balanced_accuracy'] for f in result['folds']]
    assert result['mean_participant_balanced_accuracy'] == pytest.approx(np.mean(scores))
    assert result['mean_participant_balanced_accuracy'] > 0.9
    assert result['permutation']['p_value'] == pytest.approx(0.1)  # smallest possible with 9 permutations


def test_permutations_do_not_depend_on_parallelism():
    a = run.evaluate(rows(), 'eeg', permutations=6, seed=3, jobs=1)['permutation']
    b = run.evaluate(rows(), 'eeg', permutations=6, seed=3, jobs=2)['permutation']
    assert a == b


def test_within_participant_standardization_uses_no_labels():
    data = rows()
    X = np.stack([r['eeg'] for r in data]); groups = np.array([r['subject'] for r in data])
    Z = run.standardize_within(X, groups)
    for g in np.unique(groups):
        assert np.allclose(Z[groups == g].mean(axis=0), 0) and np.allclose(Z[groups == g].std(axis=0), 1)


def s03(sizes=(40, 40, 40, 40, 40), order=('pronounced', 'inner', 'inner', 'visualized', 'visualized')):
    condition = np.concatenate([[c] * n for c, n in zip(order, sizes)])
    block = np.concatenate([[i + 1] * n for i, n in enumerate(sizes)])
    return condition, block


def test_subject3_correction_selects_second_inner_block():
    condition, block = s03()
    fixed, n = run.apply_subject3_correction(run.S03_FILE, condition, block)
    assert n == 40 and (fixed[80:120] == 'visualized').all() and (fixed[40:80] == 'inner').all()
    # A trial excluded from the first inner block shifts rows but not the selection.
    condition, block = s03(sizes=(40, 39, 40, 40, 40))
    fixed, n = run.apply_subject3_correction(run.S03_FILE, condition, block)
    assert n == 40 and (fixed[79:119] == 'visualized').all() and (fixed[40:79] == 'inner').all()
    same, n = run.apply_subject3_correction('sub-04/ses-01/eeg/x.bdf', *s03())
    assert n == 0 and (same == s03()[0]).all()


def test_subject3_correction_refuses_unexpected_file():
    with pytest.raises(ValueError):
        run.apply_subject3_correction(run.S03_FILE, *s03(order=('pronounced', 'inner', 'visualized', 'inner', 'visualized')))
    with pytest.raises(ValueError):
        run.apply_subject3_correction(run.S03_FILE, *s03(sizes=(40, 30, 40, 40, 40)))


def test_lock_extends_is01_lock():
    import json
    new = json.loads(run.LOCK.read_text()); old = json.loads((run.HERE.parent / 'is01' / 'dataset-lock.json').read_text())
    assert new['commit'] == old['commit'] and new['files'][:3] == old['files']
    assert len(new['files']) == 30 and len({f['path'] for f in new['files']}) == 30
