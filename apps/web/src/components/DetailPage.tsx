import { getDictionary, localePath, type Locale } from "@/content";
import { articles } from "@/content/pages";
import { pageLabels, type PageId } from "@/content/routes";
import { repoLink, REPO_URL } from "@/content/links";
import { withBase } from "@/lib/site";
import { Dreams } from "@/sections/Dreams";
import { SiteFooter } from "@/sections/OpenResearch";
import { Is02Results } from "@/viz/Is02Results";
import { PilotResults } from "@/viz/PilotResults";
import { ResearchPages } from "./ResearchPages";
import { ExtLink } from "./ui";

export function DetailPage({ locale, page }: { locale: Locale; page: PageId }) {
  const t = getDictionary(locale);
  const article = articles[locale][page];
  const es = locale === "es";
  const updated = new Intl.DateTimeFormat(es ? "es-ES" : "en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(article.updated));
  const summary = es ? "Resumen" : "Summary";
  return <>
    <main id="main">
      <article className="section research-article" aria-labelledby="article-title"><div className="frame"><div className="wrap">
        <nav aria-label={es ? "Ruta de navegación" : "Breadcrumb"} className="t-small"><a className="link" href={withBase(localePath(locale))}>{es ? "Inicio" : "Home"}</a> / {pageLabels[locale][page]}</nav>
        <p className="evidence-label mt-10">{article.tag}</p>
        <h1 id="article-title" className="t-title mt-5 max-w-[16em]">{article.title}</h1>
        <p className="t-lead mt-7 max-w-[32em]">{article.lead}</p>
        <p className="t-small mt-5">{es ? "Actualizado: " : "Updated: "}<time dateTime={article.updated}>{updated}</time></p>
        {page === "experiments" ? <>
          <h2 className="article-part">{es ? "IS-02 · diez participantes, uno reservado cada vez" : "IS-02 · ten participants, one held out at a time"}</h2>
          <Is02Results locale={locale} />
          <h2 className="article-part">{es ? "IS-01 · piloto con un participante" : "IS-01 · single-participant pilot"}</h2>
          <PilotResults locale={locale} />
        </> : article.rows.length > 0 ? <div className="article-table card mt-10" tabIndex={0} role="group" aria-label={`${summary} · ${article.tag}`}><table>
          <caption>{summary} · {article.tag}</caption>
          <thead><tr>{article.columns.map((c) => <th scope="col" key={c}>{c}</th>)}</tr></thead>
          <tbody>{article.rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => i === 0 ? <th scope="row" key={i}>{cell}</th> : <td key={i}>{cell}</td>)}</tr>)}</tbody>
        </table></div> : null}
        <div className="article-sections">{article.sections.map((section, i) => <section key={section.title}>
          <h2 className="article-sections__title"><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{section.title}</h2><p className="t-body">{section.text}</p>
        </section>)}</div>
        {page !== "dreams" ? <aside className="article-sources card" aria-labelledby="sources-title">
          <h2 id="sources-title" className="article-sections__title">{es ? "Fuentes y métodos" : "Sources and methods"}</h2>
          <ul>
            <li><ExtLink href={repoLink("protocol", locale)} newTab={t.common.newTab}>{es ? "Protocolo completo IS-01 / NPF-02" : "Full IS-01 / NPF-02 protocol"}</ExtLink></li>
            {page === "experiments" ? <li><ExtLink href={`${REPO_URL}/blob/main/experiments/is02/reports/loso-10.md`} newTab={t.common.newTab}>{es ? "Informe de IS-02 y limitaciones (inglés)" : "IS-02 report and limitations"}</ExtLink></li> : null}
            <li><ExtLink href={`${REPO_URL}/blob/main/experiments/is01/reports/pilot-sub01.md`} newTab={t.common.newTab}>{es ? "Informe del piloto IS-01 y limitaciones (inglés)" : "IS-01 pilot report and limitations"}</ExtLink></li>
            <li><ExtLink href={`${REPO_URL}/blob/main/experiments/is01/README.md`} newTab={t.common.newTab}>{es ? "Métodos, datos y reproducción (inglés)" : "Methods, data and reproduction"}</ExtLink></li>
            {page === "experiments" ? <li><ExtLink href={repoLink("is02", locale)} newTab={t.common.newTab}>{es ? "Plan de IS-02, congelado antes de ejecutar" : "IS-02 plan, frozen before the run"}</ExtLink></li> : null}
            {page === "innerSpeech" ? <li><ExtLink href="https://pubmed.ncbi.nlm.nih.gov/26011789/" newTab={t.common.newTab}>{es ? "Revisión sobre habla interna · Alderson-Day y Fernyhough" : "Inner speech review · Alderson-Day and Fernyhough"}</ExtLink></li> : null}
          </ul>
        </aside> : null}
      </div></div></article>
      {page === "dreams" ? <Dreams t={t.dreams} common={t.common} locale={locale} /> : null}
      <ResearchPages locale={locale} current={page} />
    </main>
    <SiteFooter footer={t.footer} common={t.common} locale={locale} />
  </>;
}
