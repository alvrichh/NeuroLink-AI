import type { CSSProperties } from "react";
import type { Locale } from "@/content";
import { is02, is02Analyses, is02Copy, is02Participants } from "@/content/is02";
import { CHANCE } from "@/content/pilot";
import { cx } from "@/lib/site";

const SCALE = 0.4;

/** IS-02 as a figure: analyses against chance, the test, and every held-out participant. */
export function Is02Results({ locale }: { locale: Locale }) {
  const t = is02Copy[locale];
  const tag = locale === "es" ? "es-ES" : "en-GB";
  const pct = (v: number, digits = 2) =>
    new Intl.NumberFormat(tag, { style: "percent", minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v);
  const num = (v: number, digits = 2) => new Intl.NumberFormat(tag, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v);
  const count = (v: number) => new Intl.NumberFormat(tag, { useGrouping: "always" }).format(v);
  const primary = is02Analyses[0]!;
  const cue = is02Analyses.find((a) => a.id === "cueEeg")!;
  const values: Record<string, string> = {
    permutations: String(primary.permutations),
    alpha: num(is02.alpha),
    nullMean: pct(is02.nullMean),
    nullQuantile95: pct(is02.nullQuantile95),
    cueP: num(cue.pValue ?? 1),
    files: String(is02.files),
    accepted: count(is02.accepted),
    excluded: String(is02.excluded),
    innerTrials: count(is02.innerTrials),
    relabelled: String(is02.relabelled),
  };
  const fill = (text: string) => text.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
  const chance = { "--chance": `${(CHANCE / SCALE) * 100}%` } as CSSProperties;

  return (
    <figure className="pilot" aria-labelledby="is02-title">
      <div className="pilot__panel card">
        <p className="evidence-label">{t.label}</p>
        <h2 id="is02-title" className="pilot__title">{t.title}</h2>
        <div className="pilot__bars" style={chance}>
          <p className="pilot__chance"><span>{t.chance}</span></p>
          <ul className="pilot__rows" aria-label={t.axis}>
            {is02Analyses.map((row) => (
              <li className={cx("pilot__row", row.primary && "is-primary")} key={row.id}>
                <p className="pilot__name">
                  {t.analysis[row.id]}
                  {row.primary ? <span className="pilot__tag">{t.primaryTag}</span> : null}
                  <span className="pilot__n">
                    {count(row.n)} {t.trials} · {row.pValue === null ? t.notTested : `p = ${num(row.pValue, row.primary ? 2 : 3)}`}
                  </span>
                </p>
                <div className="pilot__track" aria-hidden="true"><span className="pilot__bar" style={{ width: `${(row.meanAccuracy / SCALE) * 100}%` }} /></div>
                <p className="pilot__value">{pct(row.meanAccuracy)}</p>
              </li>
            ))}
          </ul>
          <p className="pilot__axis" aria-hidden="true">
            {[0, 10, 20, 30, 40].map((tick) => <span key={tick} style={{ left: `${(tick / (SCALE * 100)) * 100}%` }}>{tick}{tick === 40 ? "%" : ""}</span>)}
          </p>
        </div>
        <figcaption className="pilot__note">{t.note}</figcaption>
      </div>

      <div className="pilot__grid">
        <div className="pilot__panel card">
          <h3 id="is02-test" className="pilot__subtitle">{t.verdictTitle}</h3>
          <p className="pilot__verdict">{t.verdict}</p>
          <dl className="pilot__stats">
            <div><dt>{t.stats.p}</dt><dd className="pilot__figure">p = {num(primary.pValue ?? 1)}</dd><dd>{fill(t.stats.pNote)}</dd></div>
            <div><dt>{t.stats.mean}</dt><dd className="pilot__figure">{pct(primary.meanAccuracy)}</dd><dd>{fill(t.stats.meanNote)}</dd></div>
            <div><dt>{t.stats.cue}</dt><dd className="pilot__figure">{pct(cue.meanAccuracy)}</dd><dd>{fill(t.stats.cueNote)}</dd></div>
          </dl>
        </div>

        <div className="pilot__panel card">
          <h3 id="is02-people" className="pilot__subtitle">{t.participantsTitle}</h3>
          <div className="pilot__bars pilot__bars--compact" style={chance}>
            <p className="pilot__chance"><span>{t.chance}</span></p>
            <ul className="pilot__rows">
              {is02Participants.map((p) => (
                <li className="pilot__row" key={p.participant}>
                  <p className="pilot__name">{t.participant} {p.participant}<span className="pilot__n">{p.n} {t.trials}</span></p>
                  <div className="pilot__track" aria-hidden="true"><span className="pilot__bar" style={{ width: `${(p.balancedAccuracy / SCALE) * 100}%` }} /></div>
                  <p className="pilot__value">{pct(p.balancedAccuracy, 1)}</p>
                </li>
              ))}
            </ul>
          </div>
          <p className="pilot__note">{t.participantsNote}</p>
        </div>
      </div>
      <p className="pilot__note pilot__note--data">{fill(t.dataNote)}</p>
    </figure>
  );
}
