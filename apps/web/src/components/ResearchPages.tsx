import type { Locale } from "@/content";
import { articles } from "@/content/pages";
import { pageIds, pageLabels, pagePath, type PageId } from "@/content/routes";
import { withBase } from "@/lib/site";
import { ArrowRight } from "./icons";

const copy = {
  en: { eyebrow: "Explore the project", title: "From questions to evidence." },
  es: { eyebrow: "Explora el proyecto", title: "De las preguntas a la evidencia." },
};

/** Three doors into the research pages. `current` leaves out the open page. */
export function ResearchPages({ locale, current }: { locale: Locale; current?: PageId }) {
  const t = copy[locale];
  return (
    <section id="explore" className="section explore" aria-labelledby="explore-title">
      <div className="frame"><div className="wrap">
        <p className="explore__tag">{t.eyebrow}</p>
        <h2 id="explore-title" className="t-heading mt-5">{t.title}</h2>
        <ul className="explore__grid">
          {pageIds.filter((id) => id !== current).map((id) => {
            const article = articles[locale][id];
            return (
              <li key={id}>
                <a className="explore__card card card-lift" href={withBase(pagePath(id, locale))}>
                  <span className="explore__tag">{article.tag}</span>
                  <span className="explore__name">{pageLabels[locale][id]}</span>
                  <span className="explore__summary">{article.summary}</span>
                  <span className="explore__go" aria-hidden="true"><ArrowRight size={18} /></span>
                </a>
              </li>
            );
          })}
        </ul>
      </div></div>
    </section>
  );
}
