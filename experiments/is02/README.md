# IS-02 — leave-one-subject-out evaluation

Frozen plan: [English](../../docs/en/research/is02-plan.md) · [Español](../../docs/research/is02-plan.md).
[Executed results](reports/loso-10.md): mean balanced accuracy over ten held-out participants 26.31%,
permutation p=0.06; no evidence of transfer across people.
Scientific code only; nothing here is connected to the website, a network, the privacy gate or a device.

`run.py` imports feature extraction, the model, scoring and the permutation shuffle from
[`../is01/baseline.py`](../is01/baseline.py), which is unchanged. `dataset-lock.json` pins 30 raw
files of OpenNeuro ds003626 2.1.2 (19.6 GB); its first three entries are the IS-01 lock.

## Reproduce (Python 3.12)

```bash
python3.12 -m venv .venv && . .venv/bin/activate
python -m pip install -r experiments/is02/requirements.txt
python -m pytest experiments/is01/tests experiments/is02/tests -q
python experiments/is02/run.py fetch        # downloads, verifies, extracts and deletes one file at a time
python experiments/is02/run.py audit --output runs/is02/audit.json
python experiments/is02/run.py evaluate --jobs 4 --output runs/is02/aggregate.json
```

`fetch` needs about 1 GB of free disk at a time and writes trial features to `data/is02/features/`
(ignored by git; never commit them). `evaluate --rehearsal` shuffles every label first and is only
a timing and software check. Tests are synthetic and are not evidence of EEG performance.
