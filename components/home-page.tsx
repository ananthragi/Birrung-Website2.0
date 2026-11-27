import dynamic from "next/dynamic";
import Image from "next/image";
import { EnquiryForm } from "@/components/forms";
import { HeroStage } from "@/components/hero-stage";
import { Reveal } from "@/components/reveal";
import { OpenButton } from "@/components/open-button";
import { WhyBirrung } from "@/components/why-birrung";
import { CountUp } from "@/components/count-up";
import { ReviewSlider } from "@/components/review-slider";
import { HardwareSection } from "@/components/hardware-section";
import { SolutionSection } from "@/components/solution-section";
import { Check } from "@/components/sprite";
import {
  featureLines,
  homeAboutPoints,
  homeMetrics,
  homeProofItems,
  homeReviews,
  homeSteps,
  type HomeContentFields,
} from "@/lib/cms";
import { venues } from "@/lib/media";
import { isSolutionShown } from "@/lib/site";
import { address, email, phoneDisplay, phoneHref } from "@/lib/site";

const StepShow = dynamic(() => import("@/components/step-show").then((mod) => mod.StepShow));

export function HomePage({ content }: { content: HomeContentFields }) {
  const heroNoteParts = content.heroNote.split(/(See how it works)/i);
  const proof = homeProofItems(content);
  const metrics = homeMetrics(content);
  const steps = homeSteps(content);
  const reviews = homeReviews(content);
  const aboutPoints = homeAboutPoints(content);
  const broadcast = featureLines(content.broadcastFeatures);
  const spectrum = featureLines(content.spectrumFeatures);

  return (
    <main id="content" className="home-page">
      <section className="hero" id="home">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">
              <i /> {content.eyebrow}
            </p>
            <h1>
              <span className="hero-line">{content.heroTitleLine}</span>
              <em>{content.heroTitleEm}</em>
            </h1>
            <p className="hero-copy">{content.heroCopy}</p>
            <p className="hero-aside">{content.heroAside}</p>
            <div className="hero-actions">
              <OpenButton className="btn btn-gold" modal="demo">
                {content.ctaPrimary}
              </OpenButton>
              {/* <a
                className="btn btn-line hero-cta-mobile"
                href="https://birrung.com.au/login"
                target="_blank"
                rel="noopener noreferrer"
              >
                {content.ctaSecondary}
              </a> */}
            </div>
            <p className="hero-note">
              {heroNoteParts.map((part, index) =>
                /see how it works/i.test(part) ? (
                  <a href="#how" key={`${part}-${index}`}>
                    {part}
                  </a>
                ) : (
                  <span key={`${part}-${index}`}>{part}</span>
                ),
              )}
            </p>
          </div>
          <HeroStage />
        </div>
      </section>

      <Reveal as="section" className="proof" label="Product proof">
        <div className="wrap">
          <ul className="proof-list">
            {proof.map(([value, label]) => (
              <li key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <HardwareSection eyebrow={content.hardwareEyebrow} title={content.hardwareTitle} />

      <SolutionSection
        eyebrow={content.solutionEyebrow}
        title={content.solutionTitle}
        lede={content.solutionLede}
      />

      <Reveal as="section" className="section metrics" id="metrics" labelledBy="metrics-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">
                <i /> {content.metricsEyebrow}
              </p>
              <h2 id="metrics-title">{content.metricsTitle}</h2>
            </div>
            <p className="lede">{content.metricsLede}</p>
          </div>
          <div className="metric-list">
            {metrics.map((metric) => (
              <article className="metric" key={metric.title}>
                <p className="metric-num">
                  <CountUp to={Number(metric.value) || 0} />
                  <span className="metric-unit">%</span>
                </p>
                <div>
                  <h3>{metric.title}</h3>
                  <p>{metric.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="section" id="how">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">
                <i /> {content.howEyebrow}
              </p>
              <h2>{content.howTitle}</h2>
            </div>
            <p className="lede">{content.howLede}</p>
          </div>
          <StepShow steps={steps} />
          <div className="after-steps">
            <p>{content.howAfterNote}</p>
            <OpenButton className="btn btn-gold" modal="demo">
              {content.ctaPrimary}
            </OpenButton>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="section" id="venues" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">
                <i /> {content.venuesEyebrow}
              </p>
              <h2>{content.venuesTitle}</h2>
            </div>
            <p className="lede">{content.venuesLede}</p>
          </div>
          <div className="venue-grid">
            {venues.map((venue) => {
              const linked = isSolutionShown(venue.slug);
              const media = (
                <>
                  <Image
                    src={venue.image}
                    alt={venue.alt}
                    fill
                    loading="lazy"
                    placeholder="blur"
                    quality={70}
                    sizes="(min-width: 900px) 380px, 100vw"
                  />
                  <div className="venue-copy">
                    <h3>
                      {venue.title}
                      {linked ? (
                        <span className="venue-go" aria-hidden="true">
                          <svg viewBox="0 0 24 24">
                            <path
                              d="M8 16 16 8M10 8h6v6"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      ) : null}
                    </h3>
                    <p>{venue.text}</p>
                  </div>
                </>
              );

              if (linked) {
                return (
                  <a className={`venue-card ${venue.className}`} href={venue.href} key={venue.slug}>
                    {media}
                  </a>
                );
              }

              return (
                <article className={`venue-card ${venue.className} is-static`} key={venue.slug}>
                  {media}
                </article>
              );
            })}
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="section on-night" id="reviews">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">
                <i /> {content.reviewsEyebrow}
              </p>
              <h2>{content.reviewsTitle}</h2>
            </div>
            <p className="lede">{content.reviewsLede}</p>
          </div>
          <ReviewSlider reviews={reviews} />
        </div>
      </Reveal>

      <Reveal as="section" className="section about" id="about">
        <div className="wrap">
          <WhyBirrung
            title={content.aboutTitle}
            lede={content.aboutLede}
            ctaPrimary={content.ctaPrimary}
            ctaSecondary={content.ctaSecondary}
            points={aboutPoints}
          />
        </div>
      </Reveal>

      <Reveal as="section" className="section" id="pricing">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">
                <i /> {content.pricingEyebrow}
              </p>
              <h2>{content.pricingTitle}</h2>
            </div>
            <p className="lede">{content.pricingLede}</p>
          </div>
          <div className="plans">
            <article className="plan plan-pop">
              <p className="badge">Most popular</p>
              <h3>{content.broadcastName}</h3>
              <p className="price">
                {content.broadcastPrice} <small>{content.broadcastPriceNote}</small>
              </p>
              <ul>
                {broadcast.map((item) => (
                  <li key={item}>
                    <Check /> {item}
                  </li>
                ))}
              </ul>
              <OpenButton className="btn btn-gold" modal="demo">
                {content.ctaPrimary}
              </OpenButton>
            </article>
            <article className="plan plan-ent">
              <h3>{content.spectrumName}</h3>
              <p className="price">{content.spectrumPrice}</p>
              <ul>
                {spectrum.map((item) => (
                  <li key={item}>
                    <Check /> {item}
                  </li>
                ))}
              </ul>
              <OpenButton className="btn btn-gold" modal="demo">
                {content.ctaPrimary}
              </OpenButton>
            </article>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="section" id="contact" style={{ paddingTop: 0 }}>
        <div className="wrap contact-grid">
          <div className="contact-panel">
            <p className="eyebrow">
              <i /> {content.contactEyebrow}
            </p>
            <h2 className="block-title">{content.contactTitle}</h2>
            <p className="lede">{content.contactLede}</p>
            <div className="contact-links">
              <div>
                <span>Email</span>
                <a href={`mailto:${email}`}>{email}</a>
              </div>
              <div>
                <span>Contact</span>
                <a href={phoneHref}>{phoneDisplay}</a>
              </div>
            </div>
            <p className="address">{address}</p>
          </div>
          <div className="form-card">
            <EnquiryForm kind="contact" />
          </div>
        </div>
      </Reveal>
    </main>
  );
}
