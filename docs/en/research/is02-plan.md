# IS-02 — across-participant evaluation (draft plan)

[Español](../../research/is02-plan.md)

**Status (2026-12-10): draft for review. Not executed. No data has been downloaded, no model has been fitted and there is no result.** Nothing here may be reported as evidence. The plan becomes binding only once the open decisions below are closed, a dataset lock is reviewed and this file is marked *frozen* in a commit made **before** any score is computed.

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
4. **Participant 3.** The dataset authors document condition corrections for this participant. They must be read from the primary source, written into the lock notes and applied by an explicit, tested rule. A sensitivity analysis without participant 3 is reported next to the main result.

## Primary analysis

- **Estimand:** balanced accuracy on held-out participants, four classes, chance 25%.
- **Statistic:** unweighted mean of per-participant balanced accuracy (each person counts once, whatever their trial count).
- **Test:** label permutations within each participant/session/condition block with full pipeline refits; p = (1 + null ≥ observed) / (B + 1); one-sided; α = 0.05 (proposed, to confirm); fixed seed recorded in the frozen plan.
- **Reported regardless of outcome:** every participant's score, pooled confusion counts, macro-F1, log loss and Brier score, the audit table and all controls.

Only this analysis supports a claim. One participant scoring high is not a finding; neither is a control scoring higher or lower than EEG.

## How results will be read

| Outcome | What we will say |
| --- | --- |
| p ≥ 0.05 | No evidence that this baseline transfers across people. Not proof that it never can. |
| p < 0.05, controls near chance | Weak evidence of transferable information in a closed four-word task; replication and an artifact analysis are required before any further claim. |
| p < 0.05, EOG/EMG or cue controls also clearly above chance | The score cannot be attributed to inner speech. Reported as a confound finding. |

In every case: four instructed words in a laboratory are not free inner speech, and none of this validates intent detection, a mental password or a privacy firewall (that is NPF-02, which needs its own data).

## Open decisions (to close before freezing)

1. **Permutation count B.** IS-01 used 199. A larger B gives a finer p-value but multiplies run time by the number of folds. Proposal: measure one full refit on the real data volume without looking at scores, then fix B.
2. **Disk and memory budget.** The NEMAR catalogue lists 24.6 GB for the whole dataset across all conditions; the exact inner-speech subset size comes from the new lock.
3. **Secondary analysis: per-participant standardization.** Z-scoring a held-out participant's features with their own unlabeled statistics is an option for across-subject transfer, but it uses test-participant data. Proposal: keep the strict training-only scaler as primary and report the alternative as a clearly labelled exploratory result, or drop it.
4. **Stopping rule.** One execution of the frozen plan. Any later change of features or model is a new experiment with a new identifier, not a rerun of IS-02.

## Out of scope

New recordings, any device, between-day transfer, calibration or abstention policies, false activations per hour, and connecting any model to the website, a network or the privacy gate.

[Roadmap](roadmap.md) · [Datasets](inner-speech-datasets.md) · [IS-01 methods](../../../experiments/is01/README.md)
