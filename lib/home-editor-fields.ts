export type EditorField = {
  key: string;
  label: string;
  multiline?: boolean;
  rows?: number;
  hint?: string;
};

export type EditorSection = {
  id: string;
  title: string;
  description?: string;
  defaultOpen?: boolean;
  fields: EditorField[];
};

/** Grouped home CMS fields for the detailed admin editor. */
export const homeEditorSections: EditorSection[] = [
  {
    id: "seo",
    title: "SEO",
    defaultOpen: true,
    fields: [
      { key: "metaTitle", label: "SEO title" },
      { key: "metaDescription", label: "SEO description", multiline: true, rows: 4 },
    ],
  },
  {
    id: "hero",
    title: "Hero",
    defaultOpen: true,
    description: "Top of the homepage — titles, story, and CTAs.",
    fields: [
      { key: "eyebrow", label: "Eyebrow" },
      { key: "heroTitleLine", label: "Title line" },
      { key: "heroTitleEm", label: "Emphasised title" },
      { key: "heroCopy", label: "Short copy", multiline: true, rows: 4 },
      { key: "heroAside", label: "Longer story", multiline: true, rows: 10 },
      { key: "ctaPrimary", label: "Primary CTA" },
      { key: "ctaSecondary", label: "Secondary CTA" },
      { key: "heroNote", label: "Note under CTAs (include “See how it works” to link)" },
    ],
  },
  {
    id: "proof",
    title: "Proof strip",
    fields: [
      { key: "proof1Value", label: "Item 1 — value" },
      { key: "proof1Label", label: "Item 1 — label" },
      { key: "proof2Value", label: "Item 2 — value" },
      { key: "proof2Label", label: "Item 2 — label" },
      { key: "proof3Value", label: "Item 3 — value" },
      { key: "proof3Label", label: "Item 3 — label" },
      { key: "proof4Value", label: "Item 4 — value" },
      { key: "proof4Label", label: "Item 4 — label" },
    ],
  },
  {
    id: "hardware",
    title: "Hardware section",
    fields: [
      { key: "hardwareEyebrow", label: "Eyebrow" },
      { key: "hardwareTitle", label: "Title" },
    ],
  },
  {
    id: "solution",
    title: "Solution section",
    fields: [
      { key: "solutionEyebrow", label: "Eyebrow" },
      { key: "solutionTitle", label: "Title" },
      { key: "solutionLede", label: "Intro", multiline: true, rows: 4 },
    ],
  },
  {
    id: "metrics",
    title: "Market metrics",
    description: "Section head plus each research metric card.",
    fields: [
      { key: "metricsEyebrow", label: "Eyebrow" },
      { key: "metricsTitle", label: "Title" },
      { key: "metricsLede", label: "Intro", multiline: true, rows: 4 },
      { key: "metric1Value", label: "Metric 1 — number (e.g. 400)" },
      { key: "metric1Title", label: "Metric 1 — title" },
      { key: "metric1Text", label: "Metric 1 — body", multiline: true, rows: 4 },
      { key: "metric2Value", label: "Metric 2 — number" },
      { key: "metric2Title", label: "Metric 2 — title" },
      { key: "metric2Text", label: "Metric 2 — body", multiline: true, rows: 4 },
      { key: "metric3Value", label: "Metric 3 — number" },
      { key: "metric3Title", label: "Metric 3 — title" },
      { key: "metric3Text", label: "Metric 3 — body", multiline: true, rows: 4 },
      { key: "metric4Value", label: "Metric 4 — number" },
      { key: "metric4Title", label: "Metric 4 — title" },
      { key: "metric4Text", label: "Metric 4 — body", multiline: true, rows: 4 },
      { key: "metric5Value", label: "Metric 5 — number" },
      { key: "metric5Title", label: "Metric 5 — title" },
      { key: "metric5Text", label: "Metric 5 — body", multiline: true, rows: 4 },
      { key: "metric6Value", label: "Metric 6 — number" },
      { key: "metric6Title", label: "Metric 6 — title" },
      { key: "metric6Text", label: "Metric 6 — body", multiline: true, rows: 4 },
    ],
  },
  {
    id: "how",
    title: "How it works",
    description: "Four steps and the note under the steps.",
    fields: [
      { key: "howEyebrow", label: "Eyebrow" },
      { key: "howTitle", label: "Title" },
      { key: "howLede", label: "Intro", multiline: true, rows: 3 },
      { key: "step1Title", label: "Step 1 — title" },
      { key: "step1Body", label: "Step 1 — body", multiline: true, rows: 4 },
      { key: "step1Note", label: "Step 1 — short note" },
      { key: "step2Title", label: "Step 2 — title" },
      { key: "step2Body", label: "Step 2 — body", multiline: true, rows: 4 },
      { key: "step2Note", label: "Step 2 — short note" },
      { key: "step3Title", label: "Step 3 — title" },
      { key: "step3Body", label: "Step 3 — body", multiline: true, rows: 4 },
      { key: "step3Note", label: "Step 3 — short note" },
      { key: "step4Title", label: "Step 4 — title" },
      { key: "step4Body", label: "Step 4 — body", multiline: true, rows: 4 },
      { key: "step4Note", label: "Step 4 — short note" },
      { key: "howAfterNote", label: "Note under steps" },
    ],
  },
  {
    id: "venues",
    title: "Venues",
    fields: [
      { key: "venuesEyebrow", label: "Eyebrow" },
      { key: "venuesTitle", label: "Title" },
      { key: "venuesLede", label: "Intro", multiline: true, rows: 5 },
    ],
  },
  {
    id: "reviews",
    title: "Client reviews",
    description: "Large quote text for each review card.",
    fields: [
      { key: "reviewsEyebrow", label: "Eyebrow" },
      { key: "reviewsTitle", label: "Title" },
      { key: "reviewsLede", label: "Intro", multiline: true, rows: 3 },
      { key: "review1Quote", label: "Review 1 — quote", multiline: true, rows: 8 },
      { key: "review1Name", label: "Review 1 — name" },
      { key: "review1When", label: "Review 1 — role / venue" },
      { key: "review1Initials", label: "Review 1 — initials" },
      { key: "review2Quote", label: "Review 2 — quote", multiline: true, rows: 8 },
      { key: "review2Name", label: "Review 2 — name" },
      { key: "review2When", label: "Review 2 — role / venue" },
      { key: "review2Initials", label: "Review 2 — initials" },
      { key: "review3Quote", label: "Review 3 — quote", multiline: true, rows: 8 },
      { key: "review3Name", label: "Review 3 — name" },
      { key: "review3When", label: "Review 3 — role / venue" },
      { key: "review3Initials", label: "Review 3 — initials" },
      { key: "review4Quote", label: "Review 4 — quote", multiline: true, rows: 8 },
      { key: "review4Name", label: "Review 4 — name" },
      { key: "review4When", label: "Review 4 — role / venue" },
      { key: "review4Initials", label: "Review 4 — initials" },
    ],
  },
  {
    id: "about",
    title: "Why Birrung",
    fields: [
      { key: "aboutTitle", label: "Title" },
      { key: "aboutLede", label: "Intro (use a new line for a second paragraph)", multiline: true, rows: 6 },
      { key: "about1Title", label: "Point 1 — title" },
      { key: "about1Text", label: "Point 1 — body", multiline: true, rows: 3 },
      { key: "about2Title", label: "Point 2 — title" },
      { key: "about2Text", label: "Point 2 — body", multiline: true, rows: 3 },
      { key: "about3Title", label: "Point 3 — title" },
      { key: "about3Text", label: "Point 3 — body", multiline: true, rows: 3 },
      { key: "about4Title", label: "Point 4 — title" },
      { key: "about4Text", label: "Point 4 — body", multiline: true, rows: 3 },
      { key: "about5Title", label: "Point 5 — title" },
      { key: "about5Text", label: "Point 5 — body", multiline: true, rows: 3 },
      { key: "about6Title", label: "Point 6 — title" },
      { key: "about6Text", label: "Point 6 — body", multiline: true, rows: 3 },
    ],
  },
  {
    id: "pricing",
    title: "Pricing",
    description: "Plan names, prices, and feature lists (one feature per line).",
    fields: [
      { key: "pricingEyebrow", label: "Eyebrow" },
      { key: "pricingTitle", label: "Title" },
      { key: "pricingLede", label: "Intro", multiline: true, rows: 3 },
      { key: "broadcastName", label: "Broadcast — plan name" },
      { key: "broadcastPrice", label: "Broadcast — price line (e.g. $10)" },
      { key: "broadcastPriceNote", label: "Broadcast — price note (e.g. / screen / month)" },
      {
        key: "broadcastFeatures",
        label: "Broadcast — features (one per line)",
        multiline: true,
        rows: 8,
        hint: "Each line becomes a bullet on the plan card.",
      },
      { key: "spectrumName", label: "Spectrum — plan name" },
      { key: "spectrumPrice", label: "Spectrum — price line" },
      {
        key: "spectrumFeatures",
        label: "Spectrum — features (one per line)",
        multiline: true,
        rows: 6,
      },
    ],
  },
  {
    id: "contact",
    title: "Contact",
    fields: [
      { key: "contactEyebrow", label: "Eyebrow" },
      { key: "contactTitle", label: "Title" },
      { key: "contactLede", label: "Intro", multiline: true, rows: 4 },
    ],
  },
];
