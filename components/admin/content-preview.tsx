"use client";

type Props = {
  docKey: string;
  values: Record<string, string>;
};

function featureLines(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export function ContentPreview({ docKey, values }: Props) {
  if (docKey === "page:home") {
    return <HomePreview values={values} />;
  }
  if (docKey === "blog:index") {
    return (
      <div className="admin-preview-panel">
        <p className="admin-preview-kicker">Live draft preview</p>
        <h2 className="admin-preview-title">{values.title || "Page title"}</h2>
        <p className="admin-preview-lede">{values.lede || "Intro text appears here."}</p>
      </div>
    );
  }
  if (docKey.startsWith("industry:")) {
    return (
      <div className="admin-preview-panel admin-preview-hero">
        <p className="admin-preview-kicker">Live draft preview</p>
        <p className="admin-preview-eyebrow">{values.eyebrow || "Eyebrow"}</p>
        <h2 className="admin-preview-title">{values.title || "Hero title"}</h2>
        <p className="admin-preview-lede">{values.lede || "Hero intro appears here."}</p>
        {values.pageTitle ? <p className="admin-muted">SEO: {values.pageTitle}</p> : null}
      </div>
    );
  }
  return (
    <div className="admin-preview-panel">
      <p className="admin-muted">No preview for this document.</p>
    </div>
  );
}

function HomePreview({ values }: { values: Record<string, string> }) {
  const proof = [
    [values.proof1Value, values.proof1Label],
    [values.proof2Value, values.proof2Label],
    [values.proof3Value, values.proof3Label],
    [values.proof4Value, values.proof4Label],
  ];
  const steps = [1, 2, 3, 4].map((n) => ({
    title: values[`step${n}Title`],
    body: values[`step${n}Body`],
  }));
  const reviews = [1, 2, 3, 4].map((n) => ({
    quote: values[`review${n}Quote`],
    name: values[`review${n}Name`],
  }));
  const broadcast = featureLines(values.broadcastFeatures || "");

  return (
    <div className="admin-preview-panel">
      <p className="admin-preview-kicker">Live draft preview · Home</p>
      <div className="admin-preview-hero">
        <p className="admin-preview-eyebrow">{values.eyebrow || "Eyebrow"}</p>
        <h2 className="admin-preview-title">
          <span>{values.heroTitleLine || "Title line"}</span>
          <em>{values.heroTitleEm || "emphasised."}</em>
        </h2>
        <p className="admin-preview-copy">{values.heroCopy || "Short hero copy"}</p>
        <p className="admin-preview-aside">{values.heroAside || "Longer story"}</p>
        <div className="admin-preview-ctas">
          <span className="admin-preview-cta is-primary">{values.ctaPrimary || "Primary CTA"}</span>
          <span className="admin-preview-cta">{values.ctaSecondary || "Secondary CTA"}</span>
        </div>
        <p className="admin-preview-note">{values.heroNote || "Hero note"}</p>
      </div>

      <div className="admin-preview-proof">
        {proof.map(([value, label], index) => (
          <div key={index}>
            <strong>{value || "—"}</strong>
            <span>{label || "Label"}</span>
          </div>
        ))}
      </div>

      <div className="admin-preview-sections">
        <article className="admin-preview-section">
          <p className="admin-preview-eyebrow">{values.howEyebrow}</p>
          <h3>{values.howTitle || "How it works"}</h3>
          <p>{values.howLede}</p>
          <ol className="admin-preview-steps">
            {steps.map((step, index) => (
              <li key={index}>
                <strong>{step.title || `Step ${index + 1}`}</strong>
                <span>{step.body}</span>
              </li>
            ))}
          </ol>
        </article>

        <article className="admin-preview-section">
          <p className="admin-preview-eyebrow">{values.reviewsEyebrow}</p>
          <h3>{values.reviewsTitle || "Reviews"}</h3>
          {reviews.map((review, index) =>
            review.quote ? (
              <blockquote key={index} className="admin-preview-quote">
                <p>{review.quote}</p>
                <cite>{review.name}</cite>
              </blockquote>
            ) : null,
          )}
        </article>

        <article className="admin-preview-section">
          <p className="admin-preview-eyebrow">{values.pricingEyebrow}</p>
          <h3>{values.pricingTitle || "Pricing"}</h3>
          <p>
            <strong>{values.broadcastName}</strong> {values.broadcastPrice} {values.broadcastPriceNote}
          </p>
          <ul>
            {broadcast.slice(0, 6).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>

      {(values.metaTitle || values.metaDescription) && (
        <div className="admin-preview-seo">
          <p className="admin-preview-kicker">SEO snippet</p>
          <p className="admin-preview-seo-title">{values.metaTitle}</p>
          <p className="admin-preview-seo-desc">{values.metaDescription}</p>
        </div>
      )}
    </div>
  );
}
