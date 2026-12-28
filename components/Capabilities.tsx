import { ui, type Locale } from "@/lib/i18n";
import type { Site } from "@/lib/schema";

export default function Capabilities({
  locale,
  site,
}: {
  locale: Locale;
  site: Site;
}) {
  const t = ui[locale];

  return (
    <section
      className="section capabilities"
      id="capabilities"
      data-chapter="capabilities"
      aria-labelledby="capabilities-title"
    >
      <div className="container split">
        <header className="section__head split__head">
          <h2 id="capabilities-title">{site.capabilities.head}</h2>
          <p className="section__line">{site.capabilities.line}</p>
        </header>

        <div>
          <div className="capability-list">
            {site.capabilities.items.map((item) => (
              <article className="capability" key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.body}</p>
                <p className="capability__evidence">
                  {t.inProject} {item.evidence}
                </p>
              </article>
            ))}
          </div>

          {site.skills && site.skills.groups.length > 0 ? (
            <div className="skills">
              <div className="skills__head">
                <h3>{site.skills.head}</h3>
                {site.skills.line ? <p>{site.skills.line}</p> : null}
              </div>
              <dl className="skills__groups">
                {site.skills.groups
                  .filter((group) => group.items.length > 0)
                  .map((group) => (
                    <div className="skills__group" key={group.name}>
                      <dt>{group.name}</dt>
                      <dd>{group.items.join(", ")}</dd>
                    </div>
                  ))}
              </dl>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
