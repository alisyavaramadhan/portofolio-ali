import type { Locale } from "@/lib/i18n";
import type { Credential, Experience as Job, Site } from "@/lib/schema";

export default function Experience({
  locale,
  site,
  jobs,
  credentials,
}: {
  locale: Locale;
  site: Site;
  jobs: Job[];
  credentials: Credential[];
}) {
  return (
    <section
      className="section experience"
      id="experience"
      data-chapter="experience"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <header className="section__head">
          <h2 id="experience-title">{site.experience.head}</h2>
          <p className="section__line">{site.experience.line}</p>
        </header>

        <div className="experience__grid">
          <div className="jobs">
            {jobs.map((job) => (
              <article className="job" key={`${job.org}-${job.order}`}>
                <div className="job__head">
                  {job.logo ? (
                    <span className="job__logo" aria-hidden="true">
                      <img
                        src={job.logo}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                  ) : null}
                  <div className="job__main">
                    <div className="job__top">
                      <h3>{job.org}</h3>
                      <p className="job__period num">{job.period}</p>
                    </div>
                    <p className="job__role">
                      {job.role}, {job.location}
                    </p>
                    {job.bullets.length > 0 ? (
                      <ul className="job__bullets">
                        {job.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="experience__side">
            <div className="education">
              <h3 className="side-head">{site.experience.educationHead}</h3>
              <ul className="education__list">
                {site.education.map((entry) => (
                  <li className="education__item" key={entry.school}>
                    {entry.logo ? (
                      <span className="education__logo" aria-hidden="true">
                        <img
                          src={entry.logo}
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                      </span>
                    ) : null}
                    <div className="education__main">
                      <p className="education__school">{entry.school}</p>
                      <p>{entry.degree}</p>
                      <p className="education__meta num">{entry.period}</p>
                      {entry.grade ? (
                        <p className="education__meta num">{entry.grade}</p>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="credentials">
              <h3 className="side-head">
                {site.experience.credentialsHead}
              </h3>
              <ul className="credentials__list">
                {credentials.map((credential) => (
                  <li key={`${credential.title}-${credential.year}`}>
                    <span>{credential.title}</span>
                    <span className="credentials__meta num">
                      {credential.detail}, {credential.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
