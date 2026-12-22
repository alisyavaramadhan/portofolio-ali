import type { Site } from "@/lib/schema";

export default function About({ site }: { site: Site }) {
  return (
    <section
      className="section about"
      id="about"
      data-chapter="about"
      aria-labelledby="about-title"
    >
      <div className="container about__grid">
        <h2 id="about-title" className="about__head">
          {site.about.head}
        </h2>
        <div className="about__body">
          <ul className="principles">
            {site.about.principles.map((principle) => (
              <li key={principle}>{principle}</li>
            ))}
          </ul>
          {site.about.paragraphs.map((paragraph) => (
            <p className="about__paragraph" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
