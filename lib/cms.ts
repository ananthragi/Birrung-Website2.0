import { industries, industryBySlug, type Industry } from "@/lib/industries";
import { isDatabaseConfigured } from "@/lib/db/pool";
import { getPublishedContentFields, parseContentJson, type ContentDocumentRow } from "@/lib/db/content";

export const BLOG_INDEX_KEY = "blog:index";
export const HOME_KEY = "page:home";

export type IndustryContentFields = {
  title?: string;
  lede?: string;
  pageTitle?: string;
  eyebrow?: string;
};

export type HomeContentFields = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heroTitleLine: string;
  heroTitleEm: string;
  heroCopy: string;
  heroAside: string;
  ctaPrimary: string;
  ctaSecondary: string;
  heroNote: string;
  proof1Value: string;
  proof1Label: string;
  proof2Value: string;
  proof2Label: string;
  proof3Value: string;
  proof3Label: string;
  proof4Value: string;
  proof4Label: string;
  hardwareEyebrow: string;
  hardwareTitle: string;
  solutionEyebrow: string;
  solutionTitle: string;
  solutionLede: string;
  metricsEyebrow: string;
  metricsTitle: string;
  metricsLede: string;
  metric1Value: string;
  metric1Title: string;
  metric1Text: string;
  metric2Value: string;
  metric2Title: string;
  metric2Text: string;
  metric3Value: string;
  metric3Title: string;
  metric3Text: string;
  metric4Value: string;
  metric4Title: string;
  metric4Text: string;
  metric5Value: string;
  metric5Title: string;
  metric5Text: string;
  metric6Value: string;
  metric6Title: string;
  metric6Text: string;
  howEyebrow: string;
  howTitle: string;
  howLede: string;
  step1Title: string;
  step1Body: string;
  step1Note: string;
  step2Title: string;
  step2Body: string;
  step2Note: string;
  step3Title: string;
  step3Body: string;
  step3Note: string;
  step4Title: string;
  step4Body: string;
  step4Note: string;
  howAfterNote: string;
  venuesEyebrow: string;
  venuesTitle: string;
  venuesLede: string;
  reviewsEyebrow: string;
  reviewsTitle: string;
  reviewsLede: string;
  review1Quote: string;
  review1Name: string;
  review1When: string;
  review1Initials: string;
  review2Quote: string;
  review2Name: string;
  review2When: string;
  review2Initials: string;
  review3Quote: string;
  review3Name: string;
  review3When: string;
  review3Initials: string;
  review4Quote: string;
  review4Name: string;
  review4When: string;
  review4Initials: string;
  aboutTitle: string;
  aboutLede: string;
  about1Title: string;
  about1Text: string;
  about2Title: string;
  about2Text: string;
  about3Title: string;
  about3Text: string;
  about4Title: string;
  about4Text: string;
  about5Title: string;
  about5Text: string;
  about6Title: string;
  about6Text: string;
  pricingEyebrow: string;
  pricingTitle: string;
  pricingLede: string;
  broadcastName: string;
  broadcastPrice: string;
  broadcastPriceNote: string;
  broadcastFeatures: string;
  spectrumName: string;
  spectrumPrice: string;
  spectrumFeatures: string;
  contactEyebrow: string;
  contactTitle: string;
  contactLede: string;
};

export function industryContentKey(slug: string) {
  return `industry:${slug}`;
}

export function industryContentLabel(slug: string, label: string) {
  return `Solution — ${label}`;
}

export function defaultIndustryFields(industry: Industry): IndustryContentFields {
  return {
    title: industry.title,
    lede: industry.lede,
    pageTitle: industry.pageTitle,
    eyebrow: industry.eyebrow,
  };
}

export async function mergeIndustryWithCms(slug: string): Promise<Industry | null> {
  const base = industryBySlug(slug);
  if (!base) return null;
  if (!isDatabaseConfigured()) return base;
  try {
    const fields = await getPublishedContentFields(industryContentKey(slug));
    if (!fields) return base;
    return {
      ...base,
      ...(fields.title ? { title: fields.title } : {}),
      ...(fields.lede ? { lede: fields.lede } : {}),
      ...(fields.pageTitle ? { pageTitle: fields.pageTitle } : {}),
      ...(fields.eyebrow ? { eyebrow: fields.eyebrow } : {}),
    };
  } catch {
    return base;
  }
}

export function contentDocToFields(doc: ContentDocumentRow): IndustryContentFields {
  const source = parseContentJson(doc.draft_json);
  return {
    title: source.title,
    lede: source.lede,
    pageTitle: source.pageTitle,
    eyebrow: source.eyebrow,
  };
}

export async function getBlogIndexContent() {
  const defaults = {
    title: "Field notes",
    lede: "A few things customers already tell us, gathered in one place.",
  };
  if (!isDatabaseConfigured()) return defaults;
  try {
    const fields = await getPublishedContentFields(BLOG_INDEX_KEY);
    if (!fields) return defaults;
    return {
      title: fields.title || defaults.title,
      lede: fields.lede || defaults.lede,
    };
  } catch {
    return defaults;
  }
}

export function defaultHomeFields(): HomeContentFields {
  return {
    metaTitle: "Birrung | Digital Signage Made Easy",
    metaDescription:
      "Digital signage software to create, schedule and manage content on every screen you own, all from one place.",
    eyebrow: "Digital signage software",
    heroTitleLine: "Digital signage,",
    heroTitleEm: "simplified.",
    heroCopy:
      "Digital Signage software to create, schedule and manage content on every screen you own, all from one place.",
    heroAside:
      "Imagine it is Monday morning and plans have changed. There is a new offer to promote or an announcement everyone needs to see or a message that is already out of date. All you need to do is to open one dashboard, make the change, and within seconds every screen in every location shows the update. It does not matter whether that is a shop window, a reception area, a classroom or a factory floor. There are no USB sticks to carry and nobody needs to go on site. The right message is on the right screen at the right time, and you are in control from wherever you are.",
    ctaPrimary: "Claim free demo",
    ctaSecondary: "Log in",
    heroNote: "14-day free trial. No credit card required. See how it works",
    proof1Value: "3×",
    proof1Label: "Faster than traditional methods",
    proof2Value: "0",
    proof2Label: "Latency. Instant updates.",
    proof3Value: "2 min",
    proof3Label: "Campaign setup",
    proof4Value: "24/7",
    proof4Label: "Controlled remote management",
    hardwareEyebrow: "Any screen you own",
    hardwareTitle: "Hardware agnostic",
    solutionEyebrow: "Solution",
    solutionTitle: "Your campaign, your rules",
    solutionLede:
      "Everything you need to manage, organize, and deploy video advertising campaigns. Launch when you are ready.",
    metricsEyebrow: "Market metrics",
    metricsTitle: "What the research already shows.",
    metricsLede:
      "Data-driven proof of how digital signage transforms businesses. The figures below are from the studies cited, not a Birrung scoreboard.",
    metric1Value: "400",
    metric1Title: "Higher engagement",
    metric1Text:
      "As per Digital Signage Today, digital signage displays can attract up to 400% more views compared to traditional static signage.",
    metric2Value: "90",
    metric2Title: "Faster content updates",
    metric2Text: "Manage all your video content in one centralised, easy-to-navigate library.",
    metric3Value: "75",
    metric3Title: "Boost in brand awareness",
    metric3Text: "Research by Nielsen indicates that digital signage can increase brand awareness by nearly 75%.",
    metric4Value: "35",
    metric4Title: "Decrease in waiting time",
    metric4Text:
      "A study conducted by Lavi Industries found that digital signage can reduce perceived customer wait times by up to 35%.",
    metric5Value: "32",
    metric5Title: "Cost efficiency and upsell",
    metric5Text:
      "Nielsen Research Highlights: digital signage enhances cost efficiency while also creating stronger upselling opportunities for businesses.",
    metric6Value: "30",
    metric6Title: "Increase in instant purchases",
    metric6Text:
      "According to WAND Digital Research, retail brands using digital signage experienced close to 30% more impulse purchases.",
    howEyebrow: "How it works",
    howTitle: "Live in four steps",
    howLede: "Get your video ads live in just 4 simple steps.",
    step1Title: "Create your account",
    step1Body: "Sign up for a free trial and start accessing your dashboard.",
    step1Note: "14-day trial. No credit card.",
    step2Title: "Upload or build a playlist",
    step2Body:
      "Choose a local file, build a playlist of your choice, or choose YouTube content instead. The choice is yours.",
    step2Note: "A file, a playlist, or YouTube.",
    step3Title: "Generate codes",
    step3Body: "Once content is uploaded and activation codes are generated, the job is done.",
    step3Note: "Codes generated. The job is done.",
    step4Title: "Publish to screens",
    step4Body: "Birrung app or a non-native application: start broadcasting your content.",
    step4Note: "Live on the screens you own.",
    howAfterNote: "14-day free trial. No credit card required.",
    venuesEyebrow: "Premium venue categories",
    venuesTitle: "Built for every space that has something to say",
    venuesLede:
      "Retail stores, restaurants, corporate offices, stadiums and places of worship all use screens differently. Birrung adapts to how your venue works. Promote specials, welcome visitors or share service times, and schedule, update and manage it all remotely, from a browser.",
    reviewsEyebrow: "What our clients say",
    reviewsTitle: "Rooms that got simpler.",
    reviewsLede: "Join thousands of satisfied businesses transforming their spaces.",
    review1Quote:
      "Birrung is incredibly easy to use. As a VR play zone, our screens are a big part of how we connect with customers. We use them to promote tickets, birthday party packages and our players’ high scores and achievements. Whenever we want to refresh the artwork, it’s done in a click and appears on screen straight away. No one has to touch the screens or fiddle with any hardware. Birrung takes care of it all, so we can focus on giving our customers a great experience.",
    review1Name: "VR Madness Gaming Arena",
    review1When: "VR play zone",
    review1Initials: "VR",
    review2Quote:
      "Our screens showcase our weekly specials, new product launches and the taste-testing sessions we hold regularly. Because Birrung is browser-based, we can upload and update everything from home, with no need to be in the store. It also keeps running offline. Even when our internet goes down, our screens stay on and our promotions keep showing, which gives us real peace of mind.",
    review2Name: "Spice Corner",
    review2When: "Retail store",
    review2Initials: "SC",
    review3Quote:
      "As a new startup, keeping costs down mattered to us, so we were glad Birrung works smoothly on our own TVs and we didn’t need expensive screens. The team designed our menu and is always there to help when we need changes. It is like having an in-house design team at a fraction of the cost. A great team and great software to work with.",
    review3Name: "Active Bites",
    review3When: "Mexican Restaurant",
    review3Initials: "AB",
    review4Quote:
      "We used to run our TV screens from USB sticks. It worked, but managing content was a pain. Every change meant wiping the old content and loading the new files onto the USB. We don’t have a laptop in the store, and our staff had to climb a ladder just to reach the screens and swap the sticks. With Birrung, it’s much easier. No ladders and no asking staff to swap USBs. We can update our screens from wherever we are. We love the convenience, and it saves me a lot of time and effort.",
    review4Name: "Frost and Flavors Gelato",
    review4When: "Gelato shop",
    review4Initials: "FF",
    aboutTitle: "Why Birrung?",
    aboutLede:
      "Digital signage software where everything you need to get your screens working in four easy steps.\nNo artwork? No problem. Upload your existing designs, or let our team create content tailored to your venue.",
    about1Title: "Upload local or Youtube it",
    about1Text: "Add your images or videos from local drive. Else play Youtube, choice is yours",
    about2Title: "Works Offline",
    about2Text:
      "Unstable Wi-Fi or no internet? No problem. Birrung works offline, so your screens keep playing even when the connection takes a break.",
    about3Title: "Hardware Agnostic",
    about3Text: "Play content on any smart device. No proprietary hardware or expensive media players required.",
    about4Title: "Schedule or Day Part",
    about4Text:
      "Schedule content the way you wish to publish. Automatically change from breakfast-Lunch-Dinner without lifting your finger.",
    about5Title: "Centralised Management",
    about5Text:
      "Monitor all your screens from a single dashboard. Everything’s at your fingertips, so you always know what’s playing, and when.",
    about6Title: "Realtime analytics",
    about6Text: "Real-time insights into every screen. Get instant alerts when something needs your attention.",
    pricingEyebrow: "Simple, transparent pricing",
    pricingTitle: "Pay for the screens you use",
    pricingLede: "Choose a plan that fits your advertising needs. Scale up or down anytime.",
    broadcastName: "Broadcast",
    broadcastPrice: "$10",
    broadcastPriceNote: "/ screen / month",
    broadcastFeatures:
      "Supports static or video content\nYouTube integration\nFull analytics\nEmail and phone support\nDaypart or scheduling\nPlaylist / bucketlist for content",
    spectrumName: "Spectrum",
    spectrumPrice: "Customised",
    spectrumFeatures:
      "Everything in Broadcast\nSpecialised integrations\nDedicated account manager\nCustom SLA and support",
    contactEyebrow: "Get in touch",
    contactTitle: "Talk to someone who runs screens for a living.",
    contactLede:
      "Have questions about our enterprise features? Our team of signage experts is here to help you scale your network.",
  };
}

export function featureLines(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export function homeProofItems(content: HomeContentFields) {
  return [
    [content.proof1Value, content.proof1Label],
    [content.proof2Value, content.proof2Label],
    [content.proof3Value, content.proof3Label],
    [content.proof4Value, content.proof4Label],
  ] as const;
}

export function homeMetrics(content: HomeContentFields) {
  return [
    { value: content.metric1Value, title: content.metric1Title, text: content.metric1Text },
    { value: content.metric2Value, title: content.metric2Title, text: content.metric2Text },
    { value: content.metric3Value, title: content.metric3Title, text: content.metric3Text },
    { value: content.metric4Value, title: content.metric4Title, text: content.metric4Text },
    { value: content.metric5Value, title: content.metric5Title, text: content.metric5Text },
    { value: content.metric6Value, title: content.metric6Title, text: content.metric6Text },
  ];
}

export function homeSteps(content: HomeContentFields) {
  return [
    ["01", content.step1Title, content.step1Body, content.step1Note],
    ["02", content.step2Title, content.step2Body, content.step2Note],
    ["03", content.step3Title, content.step3Body, content.step3Note],
    ["04", content.step4Title, content.step4Body, content.step4Note],
  ] as [string, string, string, string][];
}

export function homeReviews(content: HomeContentFields) {
  return [
    {
      quote: content.review1Quote,
      name: content.review1Name,
      when: content.review1When,
      initials: content.review1Initials,
      score: 5 as const,
    },
    {
      quote: content.review2Quote,
      name: content.review2Name,
      when: content.review2When,
      initials: content.review2Initials,
      score: 5 as const,
    },
    {
      quote: content.review3Quote,
      name: content.review3Name,
      when: content.review3When,
      initials: content.review3Initials,
      score: 5 as const,
    },
    {
      quote: content.review4Quote,
      name: content.review4Name,
      when: content.review4When,
      initials: content.review4Initials,
      score: 5 as const,
    },
  ];
}

export function homeAboutPoints(content: HomeContentFields) {
  const icons = ["upload", "offline", "tv", "clock", "grid", "chart"] as const;
  return [
    { icon: icons[0], title: content.about1Title, text: content.about1Text },
    { icon: icons[1], title: content.about2Title, text: content.about2Text },
    { icon: icons[2], title: content.about3Title, text: content.about3Text },
    { icon: icons[3], title: content.about4Title, text: content.about4Text },
    { icon: icons[4], title: content.about5Title, text: content.about5Text },
    { icon: icons[5], title: content.about6Title, text: content.about6Text },
  ];
}

export function homeContentFromDoc(source: Record<string, string>): HomeContentFields {
  const defaults = defaultHomeFields();
  const out = { ...defaults };
  for (const key of Object.keys(defaults) as (keyof HomeContentFields)[]) {
    const value = source[key]?.trim();
    if (value) out[key] = value;
  }
  return out;
}

export async function getHomeContent(): Promise<HomeContentFields> {
  const defaults = defaultHomeFields();
  if (!isDatabaseConfigured()) return defaults;
  try {
    const fields = await getPublishedContentFields(HOME_KEY);
    if (!fields) return defaults;
    return homeContentFromDoc(fields);
  } catch {
    return defaults;
  }
}

export function allIndustryContentSeeds() {
  return industries.map((industry) => ({
    doc_key: industryContentKey(industry.slug),
    label: industryContentLabel(industry.slug, industry.label),
    draft: defaultIndustryFields(industry),
  }));
}