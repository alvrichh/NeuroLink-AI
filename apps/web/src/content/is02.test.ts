import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { is02, is02Analyses, is02Copy, is02Participants } from "./is02.ts";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const report = JSON.parse(readFileSync(resolve(repoRoot, "experiments/is02/reports/loso-10.json"), "utf8"));
const close = (a: number, b: number) => assert.equal(a.toFixed(4), b.toFixed(4));

test("every IS-02 value shown on the site equals the executed report", () => {
  assert.equal(report.status, "REAL_EEG_EXECUTED");
  assert.equal(report.git_working_tree_dirty, false);
  for (const row of is02Analyses) {
    const measured = report.experiments[row.source];
    assert.equal(row.n, measured.pooled.n, row.id);
    close(row.meanAccuracy, measured.mean_participant_balanced_accuracy);
    assert.equal(row.permutations, measured.permutation.n);
    assert.equal(row.pValue, measured.permutation.p_value);
  }
  const inner = report.experiments["inner/eeg"];
  assert.equal(is02.alpha, report.config.alpha);
  close(is02.nullMean, inner.permutation.null_mean);
  close(is02.nullQuantile95, inner.permutation.null_quantile_95);
  close(is02.logLoss, inner.pooled.log_loss);
  assert.equal(is02.accepted, report.audit_summary.accepted);
  assert.equal(is02.excluded, report.audit_summary.rejected.incomplete_sequence);
  assert.equal(is02.innerTrials, report.audit_summary.by_condition.inner);
  assert.equal(is02.relabelled, report.audit_summary.trials_relabelled);
  assert.equal(is02.files, report.audit_summary.files);
  assert.equal(is02Participants.length, inner.folds.length);
  is02Participants.forEach((p, i) => {
    assert.equal(`sub-${p.participant}`, inner.folds[i]?.held_out);
    assert.equal(p.n, inner.folds[i]?.all_trials.n);
    close(p.balancedAccuracy, inner.folds[i]?.all_trials.balanced_accuracy);
  });
});

test("the stated reading matches the numbers", () => {
  const primary = is02Analyses[0]!;
  assert.ok(primary.primary && primary.pValue !== null && primary.pValue >= is02.alpha, "copy says: no evidence");
  assert.equal(is02Participants.filter((p) => p.balancedAccuracy < 0.25).length, 3, "copy says: three below chance");
  const cue = is02Analyses.find((a) => a.id === "cueEeg")!;
  assert.ok(cue.pValue !== null && cue.pValue < is02.alpha, "copy says: cue control above chance");
});

function keys(value: unknown, path = "", out: string[] = []) {
  if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) keys(v, path ? `${path}.${k}` : k, out);
  else { out.push(path); assert.ok(String(value).trim().length > 0, `${path} is empty`); }
  return out.sort();
}

test("IS-02 copy has the same structure in both languages", () => {
  assert.deepEqual(keys(is02Copy.es), keys(is02Copy.en));
});

test("IS-02 ran the unchanged IS-01 pipeline", () => {
  const pilot = JSON.parse(readFileSync(resolve(repoRoot, "experiments/is01/reports/pilot-sub01.json"), "utf8"));
  assert.equal(report.source_sha256["baseline.py"], pilot.source_sha256);
});
