import { ui, type Locale } from "@/lib/i18n";
import type { Site } from "@/lib/schema";
import SmartLink from "./SmartLink";

export default function Contact({
  locale,
  site,
}: {
  locale: Locale;
  site: Site;
}) {
  const t = ui[locale];
  const subject = encodeURIComponent(
    locale === "en" ? "Internship enquiry" : "Pertanyaan magang",
  );
  const cvDownload = /\.pdf($|\?)/i.test(site.cv);

  return (
    <section
      className="section contact"
      id="contact"
      data-chapter="contact"
      aria-labelledby="contact-title"
    >
      <div className="container contact__grid">
        <div className="contact__copy">
          <h2 id="contact-title">{site.contact.head}</h2>
          <p className="contact__lede">{site.contact.body}</p>
        </div>
        <div className="contact__actions">
          <a
            className="btn btn--primary"
            href={`mailto:${site.email}?subject=${subject}`}
          >
            {t.emailMe}
          </a>
          <SmartLink
            className="btn btn--secondary"
            href={site.cv}
            download={cvDownload || undefined}
          >
            {t.downloadCv}
          </SmartLink>
          <a className="contact__email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <p className="contact__note">{site.contact.note}</p>
        </div>
      </div>
    </section>
  );
}
