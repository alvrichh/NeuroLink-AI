# IS-02 — across-participant evaluation, real EEG results, 2026-12-10

**Outcome: no evidence that the IS-01 baseline transfers to people it has not seen.**
Mean balanced accuracy over ten held-out participants was 26.31% against 25% chance;
permutation p = 0.06 (B = 999), above the frozen threshold of 0.05. This is a
completed computational analysis of public human EEG, not a new human experiment, and
it does not show that such transfer is impossible.

[Frozen plan](../../../docs/en/research/is02-plan.md) · [Methods and reproduction](../README.md) · [Machine-readable aggregate](loso-10.json)

## Provenance

OpenNeuro ds003626 **2.1.2**, commit `d96743351ae4e5d0ee7a1384320ea8d52a2ce698`, declared CC0.
All 30 raw BDF files (19,624,683,765 bytes) matched the sizes and MD5 hashes in
[dataset-lock.json](../dataset-lock.json). Executed at commit `92d5844`
(the commit that froze the plan), working tree clean, seed 20261210, one execution,
48 minutes on 4 cores. `run.py` SHA-256 `62b8fd92a9e48204944d666abb9d81c252f319bc90b8626f768c086a88a0f569`;
IS-01 `baseline.py` SHA-256 `d0d4cdb4140f8b7b4748db969b2a8e88178f61333cb2420cf475f9952ab2d1b3`, unchanged from the pilot.
Python 3.12.3, MNE 1.10.2, NumPy 2.3.5, SciPy 1.17.0, scikit-learn 1.8.0.

The lock, the event audit and this report were prepared by the project's AI assistant
and have **not been independently reviewed**.

## Data

5,616 complete trial sequences accepted and 20 excluded for an incomplete marker
sequence; none reconstructed. After the authors' documented correction for participant 3
(40 trials of session 1 relabelled from inner speech to visualized):
**2,228 inner-speech**, 1,120 pronounced and 2,268 visualized trials.
Per-file counts are in the JSON.

## Held-out results

Each participant is predicted by a model fitted only on the other nine. No tuning,
feature selection, ICA or use of the held-out participant's data. The test statistic is
the unweighted mean of the ten per-participant balanced accuracies.

| Analysis | Trials | Mean of participants | Pooled | Macro-F1 | Permutation p |
| --- | ---: | ---: | ---: | ---: | ---: |
| **Inner speech / EEG (primary)** | **2228** | **26.31%** | **26.25%** | **0.2616** | **0.060 (B=999)** |
| Inner speech / EOG only | 2228 | 23.69% | 23.83% | 0.2344 | 0.910 (B=199) |
| Inner speech / EMG only | 2228 | 25.28% | 25.22% | 0.2501 | 0.375 (B=199) |
| Inner speech / EEG during visual cue | 2228 | 27.82% | 27.87% | 0.2785 | 0.010 (B=199) |
| Pronounced speech / EEG | 1120 | 26.49% | 26.41% | 0.2601 | — |
| Visualized condition / EEG | 2268 | 25.27% | 25.26% | 0.2524 | — |
| Sensitivity: inner / EEG without participant 3 | 2049 | 26.16% | 26.20% | 0.2600 | — |
| Exploratory: inner / EEG, per-participant standardization | 2228 | 26.34% | 26.25% | 0.2627 | — |

Primary null distribution: mean 24.97%, 95th percentile 26.38%; observed 26.31%.
The training-majority baseline scores 24.92% (mean of participants).

### Reading, as fixed in the plan

- **Primary: p = 0.06 ≥ 0.05.** The plan's first row applies: *no evidence that this
  baseline transfers across people; not proof that it never can.* A p-value just above the
  threshold is not "almost significant"; the observed mean is 1.3 percentage points
  above chance and three participants score below 25%.
- **Cue-window control: p = 0.01.** EEG taken *while the visual cue is on screen*
  classifies the word above chance across participants (27.82%). This is a descriptive
  control, tested with 199 permutations and no multiplicity correction. The cue is an arrow
  pointing in the direction to be imagined. The result shows stimulus-locked activity that
  separates the four directions; whether it is a visual response or eye movement was not
  tested (no EOG classifier was run on the cue window). It is the kind of shortcut any future
  above-chance action-window result would have to be distinguished from.
- **EOG and EMG controls** are not above chance (p = 0.91 and 0.38).
- Excluding participant 3 or standardizing each participant with their own unlabeled
  data changes the score by less than 0.2 points. Neither was tested.

## Per participant, primary model

| Held-out participant | Trials | Balanced accuracy |
| --- | ---: | ---: |
| sub-01 | 200 | 30.50% |
| sub-02 | 239 | 25.13% |
| sub-03 | 179 | 28.93% |
| sub-04 | 240 | 30.42% |
| sub-05 | 239 | 24.19% |
| sub-06 | 215 | 29.25% |
| sub-07 | 239 | 26.26% |
| sub-08 | 200 | 22.50% |
| sub-09 | 238 | 19.61% |
| sub-10 | 239 | 26.33% |

Range 19.61%–30.50%. Ten people from one dataset do not support a population
confidence interval, and individual participants scoring above 25% are not findings.

## Primary confusion matrix

Rows are true labels; columns are predictions. Counts over 2,228 trials.

| True / predicted | arriba | abajo | derecha | izquierda |
| --- | ---: | ---: | ---: | ---: |
| arriba | 124 | 147 | 157 | 128 |
| abajo | 135 | 163 | 136 | 124 |
| derecha | 133 | 133 | 171 | 120 |
| izquierda | 145 | 135 | 150 | 127 |

Probability diagnostics: log loss **2.2124**, multiclass Brier **0.9848**; uniform
four-class probabilities would give 1.3863 and 0.75. As in IS-01, the model's confidence is
worse than no model and must not gate anything.

## Artifact sensitivity: not usable across participants

The IS-01 heuristic (95th-percentile thresholds fitted on training trials) was carried over
unchanged. Across people it breaks down: with thresholds set by the other nine
participants, **no trial** of sub-02 or sub-05 is retained and only 19% of sub-01's. The cause
was not examined. The retained-trial scores in
the JSON are therefore not interpretable and are not summarized here. A participant-aware
artifact procedure would be a new, separately planned analysis.

## What this does and does not show

- It does not show that inner speech cannot be decoded from EEG, nor that a different
  feature set or model would fail. It tests one fixed linear baseline.
- It adds nothing about intent detection, mental passwords or the privacy firewall (NPF-02).
- Four instructed words in a laboratory are not free inner speech.
- No model, feature or trial-level data is exported or deployed.

Software checks: 19 synthetic tests passed (12 IS-01, 7 IS-02), plus one full rehearsal
on shuffled labels before the plan was frozen. They verify software, not neural decoding.
