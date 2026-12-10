# IS-02 — across-participant evaluation (frozen plan)

[Español](../../research/is02-plan.md)

**Executed 2026-12-10 at the freezing commit: [report](../../../experiments/is02/reports/loso-10.md).** Primary p = 0.06; no evidence of transfer across people.

**Status at freeze (2026-12-10): FROZEN before execution.** The project owner approved the proposed choices. This file, the [dataset lock, runner and tests](../../../experiments/is02/) were committed before any model was fitted on real labels. Up to this commit the only computations were: downloading and checksum-verifying the 30 locked files, extracting features, the event audit below, and one rehearsal of the whole pipeline on **shuffled labels**. The lock and audit were prepared and checked by the project's AI assistant; they have not been independently reviewed.

## Why this is the next step

The [IS-01 pilot](../../../experiments/is01/reports/pilot-sub01.md) fitted and tested within one person on one recording day: pooled balanced accuracy 26.5%, permutation p=0.46, no evidence of above-chance performance. It cannot say anything about other people. IS-02 asks one narrower, falsifiable question:

> With the IS-01 pipeline unchanged, does a model fitted on some participants of Nieto2022 classify the four imagined words of a participant it has never seen better than chance?

A null result is a likely and useful outcome. It would be published in the same way as IS-01.

## What stays identical to IS-01

Reusing the pilot's choices removes every degree of freedom that could be tuned after seeing data.

| Element | Fixed choice |
| --- | --- |
| Dataset | OpenNeuro ds003626 2.1.2, raw BioSemi BDF, same commit as the IS-01 lock |
| Trials | Condition marker 22 (inner speech); sequence 42 → class → 44 → 45; same timing tolerances |
| Window | [0.5, 2.5) s after marker 44 |
| Features | 128 EEG channels, linked-ear reference, Welch log band power in 4–8, 8–13, 13–30 Hz (384 features) |
| Model | StandardScaler → balanced logistic regression, C=1; no tuning, no feature selection, no ICA |
| Controls | Training-majority baseline, EOG-only, EMG-only, cue-window EEG, pronounced and visualized conditions |
| Privacy | Only aggregate counts and metrics are committed; raw EEG, features, predictions and models stay local |

## What changes

1. **Unit of generalization.** Leave-one-subject-out: each fold holds out *all* sessions of one participant. The scaler and classifier are fitted on the other participants only.
2. **Dataset lock.** A new `dataset-lock.json` covering every participant's inner-speech BDF files, with byte sizes, MD5 hashes and S3 version IDs taken from the pinned commit. The IS-01 lock is not edited.
3. **Event audit for every file.** The audit table of accepted and rejected trials and raw event counts is produced and reviewed for all participants before any model is fitted. Missing or malformed sequences are excluded, never reconstructed.
4. **Participant 3.** The dataset authors' processing code ([`AdHoc_modification.py`](https://github.com/N-Nieto/Inner_Speech_Dataset/blob/3bd761aa4544b612352a52bae5094be75ba238c8/Python_Processing/lib/AdHoc_modification.py)) states that in session 1 this participant performed the visualized condition instead of inner speech for rows 80–119 of their 200-row events table, and relabels them. Those rows are the second inner-speech block. One trial of that session lacks a start marker: the authors reconstruct it, we exclude it, so row numbers shift by one. The rule here therefore selects "the second inner-speech block of sub-03/ses-01" (40 trials) and refuses to run if the block structure is not the documented one. A sensitivity analysis without participant 3 is reported next to the main result.

## Primary analysis

- **Estimand:** balanced accuracy on held-out participants, four classes, chance 25%.
- **Statistic:** unweighted mean of per-participant balanced accuracy (each person counts once, whatever their trial count).
- **Test:** label permutations within each participant/session/condition block with full pipeline refits; p = (1 + null ≥ observed) / (B + 1); one-sided; α = 0.05; seed 20261210; **B = 999**.
- **Reported regardless of outcome:** every participant's score, pooled confusion counts, macro-F1, log loss and Brier score, the audit table and all controls.

Only this analysis supports a claim. One participant scoring high is not a finding; neither is a control scoring higher or lower than EEG.

## How results will be read

| Outcome | What we will say |
| --- | --- |
| p ≥ 0.05 | No evidence that this baseline transfers across people. Not proof that it never can. |
| p < 0.05, controls near chance | Weak evidence of transferable information in a closed four-word task; replication and an artifact analysis are required before any further claim. |
| p < 0.05, EOG/EMG or cue controls also clearly above chance | The score cannot be attributed to inner speech. Reported as a confound finding. |

In every case: four instructed words in a laboratory are not free inner speech, and none of this validates intent detection, a mental password or a privacy firewall (that is NPF-02, which needs its own data).

## Decisions closed at freeze

1. **Permutations.** The shuffled-label rehearsal took 67 s for 8 permutations of four tests on 4 cores. B = 999 for the primary test; 199 for each control test.
2. **Controls "clearly above chance".** The EOG-only, EMG-only and cue-window EEG classifiers each get the same permutation test (199 permutations, same seed and blocks). A control counts as above chance when its p < 0.05, uncorrected. These three tests are descriptive: they decide which row of the table above applies and support no claim of their own. Pronounced and visualized conditions are reported as scores only.
3. **Per-participant standardization** is included as an exploratory score only, with no test, and is labelled as using unlabeled data of the held-out participant.
4. **Sensitivity without participant 3**: score only, no test.
5. **Data.** 30 raw files, 19,624,683,765 bytes, each downloaded, MD5-verified, reduced to trial features and deleted in turn. Feature caches stay local and are not committed.
6. **One execution.** The runner refuses to overwrite its output. If a run crashes before writing, the same commit is rerun with the same seed; the result is deterministic. Any change of features, model or rules is a new experiment with a new identifier.

## Event audit (computed before freezing; counts only)

| | Trials |
| --- | ---: |
| Complete sequences accepted | 5,616 |
| Excluded, incomplete sequence | 20 |
| Inner speech after the participant-3 correction | 2,228 |
| Pronounced | 1,120 |
| Visualized (including 40 relabelled) | 2,268 |

The dataset documentation gives 5,640 trials; the remaining 4 have no class marker in the raw recording and cannot be labelled. The three sub-01 files reproduce the IS-01 audit exactly (500 accepted, 200 inner speech). Per-file counts are in the report.

## Out of scope

New recordings, any device, between-day transfer, calibration or abstention policies, false activations per hour, and connecting any model to the website, a network or the privacy gate.

[Roadmap](roadmap.md) · [Datasets](inner-speech-datasets.md) · [IS-01 methods](../../../experiments/is01/README.md)
