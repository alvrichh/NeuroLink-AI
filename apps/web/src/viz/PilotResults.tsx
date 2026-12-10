import type { CSSProperties } from "react";
import type { Locale } from "@/content";
import { analyses, CHANCE, pilotCopy, primary, sessions } from "@/content/pilot";
import { cx } from "@/lib/site";

/** Upper end of the bar scale. Zero-based, so bar length is proportional. */
const SCALE = 0.4;

/**
 * The IS-01 pilot as a figure: every analysis against the chance line, the
 * primary model per held-out session, the permutation test and the confusion
 * matrix. Static markup, no client JavaScript; the table below it carries
 * the same values for assistive technology and for copying.
 */
export function PilotResults({ locale }: { locale: Locale }) {
  const t = pilotCopy[locale];
  const tag = locale === "es" ? "es-ES" : "en-GB";
  const pct = (v: number, digits = 1) =>
    new Intl.NumberFormat(tag, { style: "percent", minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v);
  const num = (v: number, digits: number) =>
    new Intl.NumberFormat(tag, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v);
  const total = primary.confusion.flat().reduce((a, b) => a + b, 0);
  const values: Record<string, string> = {
    permutations: String(primary.permutations),
    pooled: pct(analyses[0]!.balancedAccuracy),
    nullMean: pct(primary.nullMean, 2),
    uniform: num(primary.uniformLogLoss, 3),
    total: String(total),
    perWord: String(total / primary.labels.length),
  };
  const fill = (text: string) => text.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
  const peak = Math.max(...primary.confusion.flat());

  return (
    <figure className="pilot" aria-labelledby="pilot-title">
      <div className="pilot__panel card">
        <p className="evidence-label">{t.label}</p>
        <h2 id="pilot-title" className="pilot__title">{t.title}</h2>
        <div className="pilot__bars" style={{ "--chance": `${(CHANCE / SCALE) * 100}%` } as CSSProperties}>
          <p className="pilot__chance"><span>{t.chance}</span></p>
          <ul className="pilot__rows" aria-label={t.axis}>
          {analyses.map((row) => (
            <li className={cx("pilot__row", row.primary && "is-primary")} key={row.id}>
              <p className="pilot__name">
                {t.analysis[row.id]}
                {row.primary ? <span className="pilot__tag">{t.primaryTag}</span> : null}
                <span className="pilot__n">{row.n} {t.trials}</span>
              </p>
              <div className="pilot__track" aria-hidden="true"><span className="pilot__bar" style={{ width: `${(row.balancedAccuracy / SCALE) * 100}%` }} /></div>
              <p className="pilot__value">{pct(row.balancedAccuracy)}</p>
            </li>
          ))}
          </ul>
          <p className="pilot__axis" aria-hidden="true">{[0, 10, 20, 30, 40].map((tick) => <span key={tick} style={{ left: `${(tick / (SCALE * 100)) * 100}%` }}>{tick}{tick === 40 ? "%" : ""}</span>)}</p>
        </div>
        <figcaption className="pilot__note">{t.note}</figcaption>
      </div>

      <div className="pilot__grid">
        <section className="pilot__panel card" aria-labelledby="pilot-test">
          <h3 id="pilot-test" className="pilot__subtitle">{t.statTitle}</h3>
          <dl className="pilot__stats">
            <div><dt>{t.stats.p}</dt><dd className="pilot__figure">p = {num(primary.pValue, 2)}</dd><dd>{fill(t.stats.pNote)}</dd></div>
            <div><dt>{t.stats.mean}</dt><dd className="pilot__figure">{pct(primary.sessionMean, 2)}</dd><dd>{fill(t.stats.meanNote)}</dd></div>
            <div><dt>{t.stats.logLoss}</dt><dd className="pilot__figure">{num(primary.logLoss, 3)}</dd><dd>{fill(t.stats.logLossNote)}</dd></div>
          </dl>
          <h3 className="pilot__subtitle mt-8">{t.sessionsTitle}</h3>
          <ul className="pilot__sessions">
            {sessions.map((s) => (
              <li key={s.session}>
                <span className="pilot__n">{t.session} {s.session} · {s.n} {t.trials}</span>
                <span className="pilot__figure">{pct(s.balancedAccuracy, 2)}</span>
              </li>
            ))}
          </ul>
          <p className="pilot__note">{t.sessionsNote}</p>
        </section>

        <section className="pilot__panel card" aria-labelledby="pilot-matrix">
          <h3 id="pilot-matrix" className="pilot__subtitle">{t.matrixTitle}</h3>
          <div className="pilot__scroll" tabIndex={0} role="group" aria-labelledby="pilot-matrix">
            <table className="pilot__matrix">
              <thead>
                <tr><td /><th colSpan={4} scope="colgroup" className="pilot__n">{t.predicted}</th></tr>
                <tr><th scope="col" className="pilot__n">{t.trueLabel}</th>{primary.labels.map((l) => <th scope="col" key={l}>{l}</th>)}</tr>
              </thead>
              <tbody>
                {primary.confusion.map((row, i) => (
                  <tr key={primary.labels[i]}>
                    <th scope="row">{primary.labels[i]}</th>
                    {row.map((count, j) => (
                      <td key={j} className={cx(i === j && "is-diagonal")} style={{ "--fill": (count / peak).toFixed(2) } as CSSProperties}>{count}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="pilot__note">{fill(t.matrixNote)}</p>
        </section>
      </div>

      <details className="pilot__details">
        <summary>{t.tableTitle}</summary>
        <div className="article-table" tabIndex={0} role="group" aria-label={t.tableTitle}>
          <table>
            <thead><tr>{t.columns.map((c, i) => <th scope="col" className={cx(i > 0 && "is-num")} key={c}>{c}</th>)}</tr></thead>
            <tbody>
              {analyses.map((row) => (
                <tr key={row.id}>
                  <th scope="row">{t.analysis[row.id]}</th>
                  <td className="is-num">{row.n}</td>
                  <td className="is-num">{pct(row.balancedAccuracy)}</td>
                  <td className="is-num">{num(row.macroF1, 4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
