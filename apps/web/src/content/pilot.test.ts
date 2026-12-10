import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { articles } from "./pages.ts";
import { analyses, pilotCopy, primary, sessions } from "./pilot.ts";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const report = JSON.parse(readFileSync(resolve(repoRoot, "experiments/is01/reports/pilot-sub01.json"), "utf8"));
const close = (a: number, b: number, digits = 4) => assert.equal(a.toFixed(digits), b.toFixed(digits));

test("every pilot value shown on the site equals the executed report", () => {
  for (const row of analyses) {
    const [experiment = "", part = ""] = row.source.split(":");
    const measured = report.experiments[experiment][part];
    assert.equal(row.n, measured.n, row.id);
    close(row.balancedAccuracy, measured.balanced_accuracy);
    close(row.macroF1, measured.macro_f1);
  }
  const inner = report.experiments["inner/eeg"];
  assert.deepEqual(primary.confusion, inner.pooled.confusion_matrix);
  assert.deepEqual(primary.labels, report.labels);
  close(primary.sessionMean, inner.mean_session_balanced_accuracy);
  close(primary.nullMean, inner.permutation.null_mean);
  close(primary.logLoss, inner.pooled.log_loss);
  close(primary.uniformLogLoss, Math.log(4));
  assert.equal(primary.pValue, inner.permutation.p_value);
  assert.equal(primary.permutations, inner.permutation.n);
  assert.equal(sessions.length, inner.folds.length);
  sessions.forEach((s, i) => {
    assert.ok(inner.folds[i]?.held_out.endsWith(`ses-${s.session}`));
    assert.equal(s.n, inner.folds[i].all_trials.n);
    close(s.balancedAccuracy, inner.folds[i].all_trials.balanced_accuracy);
  });
});

function keys(value: unknown, path = "", out: string[] = []) {
  if (Array.isArray(value)) value.forEach((item, i) => keys(item, `${path}[${i}]`, out));
  else if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) keys(v, path ? `${path}.${k}` : k, out);
  else { out.push(path); assert.ok(String(value).trim().length > 0, `${path} is empty`); }
  return out.sort();
}

test("research pages and pilot copy have the same structure in both languages", () => {
  assert.deepEqual(keys(pilotCopy.es), keys(pilotCopy.en));
  assert.deepEqual(keys(articles.es), keys(articles.en));
  for (const page of Object.values(articles.en)) assert.match(page.updated, /^\d{4}-\d{2}-\d{2}$/);
});
