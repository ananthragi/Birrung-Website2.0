import type { StaticImageData } from "next/image";
import worshipLobbyWelcome from "@/images/worship-lobby-welcome.webp";
import worshipEventsKiosk from "@/images/worship-events-kiosk.webp";
import worshipCommunity from "@/images/worship-community.webp";
import worshipCommunityScreen from "@/images/worship-community-screen.webp";
import worshipLiveStream from "@/images/worship-live-stream.webp";
import worshipWayfinding from "@/images/worship-wayfinding-foyer.webp";
import gym from "@/images/eu-gym-2026.webp";
import healthcareClinic from "@/images/healthcare-clinic-signage.webp";
import healthcareKiosks from "@/images/healthcare-hospital-kiosks.webp";
import healthcareHeroWaiting from "@/images/healthcare-hero-waiting.webp";
import healthcareStaffBoard from "@/images/healthcare-staff-board.webp";
import healthcareCorridorCampaign from "@/images/healthcare-corridor-campaign.webp";
import healthcareQueueBoard from "@/images/healthcare-queue-board.webp";
import healthcareWayfindingLobby from "@/images/healthcare-wayfinding-lobby.webp";
import healthcareVisitorNotice from "@/images/healthcare-visitor-notice.webp";
import healthcarePharmacyScreen from "@/images/healthcare-pharmacy-screen.webp";
import healthcareImagingDir from "@/images/healthcare-imaging-dir.webp";
import educationSaferCampus from "@/images/education-safer-campus.webp";
import educationHero from "@/images/education-hero-announcements.webp";
import educationLoopLobby from "@/images/education-loop-lobby.webp";
import educationExamBoard from "@/images/education-exam-board.webp";
import educationRoomChange from "@/images/education-room-change.webp";
import educationExamDay from "@/images/education-exam-day.webp";
import educationShuttle from "@/images/education-shuttle-board.webp";
import educationSocialFeed from "@/images/education-social-feed.webp";
import educationLibrary from "@/images/education-library-screen.webp";
import office from "@/images/eu-office-2026.webp";
import breakfast from "@/images/hospitality-breakfast.webp";
import lunch from "@/images/hospitality-lunch.webp";
import dinner from "@/images/hospitality-dinner.webp";
import pubTaps from "@/images/hospitality-pub-taps.webp";
import motel from "@/images/hospitality-motel.webp";
import cafeSpecials from "@/images/hospitality-cafe-specials.webp";
import takeawayCounter from "@/images/hospitality-takeaway-counter.webp";
import windowSpecials from "@/images/hospitality-window-specials.webp";
import retailStore from "@/images/retail-store-screens.webp";
import retailWindow from "@/images/retail-window-sale.webp";
import retailFloor from "@/images/retail-floor-screens.webp";

export type IconName = "tv" | "bolt" | "spark" | "login" | "calendar" | "bell" | "clock" | "pin" | "play";

export type Industry = {
  slug: string;
  label: string;
  pageTitle: string;
  eyebrow: string;
  title: string;
  lede: string;
  heroPrimary: string;
  heroSecondary?: string;
  image: StaticImageData;
  alt: string;
  stage: {
    boards: {
      chip: string;
      menu: string;
      rows: { name: string; when: string }[];
      playing: string;
      image?: StaticImageData;
      side?: StaticImageData;
    }[];
    side: StaticImageData;
    sideAlt: string;
  };
  statsHead?: { eyebrow: string; title: string; lede: string };
  stats: { value: number; decimals?: number; unit?: string; text: string; source?: string }[];
  offline?: { title: string; lede: string; text: string; note: string };
  useHardwareSection?: boolean;
  hardwareBeforeHowItWorks?: boolean;
  hardwareBeforeFeatures?: boolean;
  solutionAfterBeforeStats?: boolean;
  solutionRestAfterHardware?: boolean;
  features: {
    tag: string;
    title: string;
    text: string;
    image: StaticImageData;
    alt: string;
    button?: string;
    beforeStats?: boolean;
    photoClass?: string;
    video?: string;
    images?: { image: StaticImageData; alt: string }[];
  }[];
  templates?: { title: string; text: string };
  reviewsTitle?: string;
  whyTitle: string;
  whyLede: string;
  reasons: { icon: IconName; title: string; text: string }[];
  faqs: [string, string][];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
};

function reasons(tvTitle: string): Industry["reasons"] {
  return [
    { icon: "tv", title: tvTitle, text: "No special hardware required. Use what you already have." },
    { icon: "bolt", title: "Get started within minutes", text: "Fast setup process to get your content live instantly." },
    { icon: "spark", title: "Easy to Use and Operate", text: "Intuitive interface designed for non-technical users." },
    { icon: "login", title: "Manage Screens from Single login", text: "Control one or a hundred screens from anywhere." },
    { icon: "calendar", title: "Schedule Content the way you wish", text: "Plan your content strategy ahead of time with ease." },
    { icon: "bell", title: "Gain Screen insights and Get Notifications", text: "Monitor performance and stay informed about your network." },
  ];
}

const screens = "Works with your existing TV’s or Screens***";

export const industries: Industry[] = [
  {
    slug: "retail",
    label: "Retail",
    pageTitle: "Influence purchase decisions at the point of sale.",
    eyebrow: "RETAIL",
    title: "Retail",
    lede: "Retail is a fast moving environment. Prices are subject to change with little/no prior notice. Promotions can last only a week and new stock arrives sooner than expected. Old posters will be irrelevant, printed signage cannot keep pace. It costs money to design, print and ship. Also reliant on busy staff to put it up correctly. The head office may not have full visibility of what each store is actually showing. This can lead to out of date prices, missed promotions and a brand that looks different from one shop to the next. \n\n Birrung solves this issue. You can control every screen in every store from one dashboard, using either a laptop or a smart device. A simple price change or new campaign can be live everywhere in minutes. Set promotions to start and end automatically, tailor content for each store and see what is playing where at a glance. No printing. No waiting. Deliver the right message to your customers at the right time.",
    heroPrimary: "Get started",
    heroSecondary: "Request a demo",
    useHardwareSection: true,
    image: retailStore,
    alt: "Premium clothing boutique with wall-mounted digital campaign screens",
    stage: {
      boards: [
        {
          chip: "Offer pushed to the floor",
          menu: "Shop floor",
          playing: "Window offer",
          image: retailFloor,
          side: retailWindow,
          rows: [
            { name: "New drop", when: "today" },
            { name: "Members", when: "20% off" },
            { name: "Weekend", when: "2 for 1" },
            { name: "Ends", when: "Sunday" },
          ],
        },
        {
          chip: "Window playlist is live",
          menu: "Street window",
          playing: "Sale screen",
          image: retailWindow,
          side: retailStore,
          rows: [
            { name: "Street offer", when: "live" },
            { name: "Sale", when: "30% off" },
            { name: "New season", when: "now" },
            { name: "Closes", when: "9pm" },
          ],
        },
        {
          chip: "12 screens in sync",
          menu: "All shops",
          playing: "Floor loop",
          image: retailStore,
          side: retailFloor,
          rows: [
            { name: "Screens", when: "12 online" },
            { name: "Playlist", when: "floor" },
            { name: "Next change", when: "2:00" },
            { name: "Synced", when: "just now" },
          ],
        },
      ],
      side: retailWindow,
      sideAlt: "Boutique storefront with a tall digital window sale display",
    },
    statsHead: {
      eyebrow: "On the shop floor",
      title: "What shoppers already do",
      lede: "Figures from published retail surveys. The screens meet people where the decision happens.",
    },
    stats: [
      { value: 65, text: "Consumers said instore digital messages boosts their decisions on their spending" },
      { value: 61.6, decimals: 1, text: "As per eMarketer survey, Consumers agreed they have purchased a product after seeing it in store signage screens" },
      { value: 52, text: "Customers said their advertisementment recall rate is better with Digital screens than traditional print signage." },
      { value: 40, text: "Spar Group Survey states that consumers agreed to have used their phones instantly when shopping instore for promotional content check in’s, digital coupons etc" },
      { value: 32, text: "Retailers said they have seen increase in average transactional value through digital signage" },
      { value: 28, text: "Customer have agreed that signage screens have helped them to understand a product or offering better without speaking to any sales staff" },
    ],
    features: [
      {
        tag: "WINDOW BASED SIGNAGE",
        title: "Your Storefront, Reimagined and can speak something",
        text: "Your shop front is the first thing your customers will see, so make sure they can't resist stopping by! Birrung allows you to create vibrant selling points using your shop windows, wall displays and in-store displays. With bright visuals, videos and animations you'll be able to really grab people's attention and entice them in to take a look at your latest offers. \n\n Updating is quick and easy. Log in anytime to update your screen(s) and change your display in minutes. Create a new display for your weekend sale, highlight new stock by your entrance or add extra offers in your tills. You're in control of every customer viewing your product(s).",
        image: retailWindow,
        alt: "Luxury boutique window with a tall digital sale display facing the street",
        beforeStats: true,
        images: [
          {
            image: retailWindow,
            alt: "Storefront window digital signage promoting a sale to passers-by",
          },
          {
            image: retailStore,
            alt: "In-store wall screens showing fashion campaigns across the boutique",
          },
          {
            image: retailFloor,
            alt: "Shop floor digital screens above clothing displays",
          },
        ],
      },
    ],
    whyTitle: "Why Birrung?",
    whyLede: "Everything you need to succeed.",
    reasons: reasons(screens),
    faqs: [
      ["Can I manage the screens remotely from anywhere?", "Yes, Birrung is cloud-based, allowing you to manage your screens from any device with an internet connection."],
      ["Can we use our existing TV’s or do we need to purchase special screens?", "You can use any existing TV or monitor. Birrung works with most hardware including Smart TVs and media players."],
      ["How long does it take to create an account and start bradcasting?", "You can set up your account and start broadcasting in less than 5 minutes."],
      ["Can we broadcast content from social media platforms?", "At this stage we support Youtube integration. We are working to introduce other social platforms soon"],
      ["Can the content be scheduled as per time windows?", "Absolutely. You can schedule content to run at specific times, days, or even for specific seasons."],
    ],
    ctaTitle: "Get started with Birrung",
    ctaText: "Amaze your customers today.",
    ctaButton: "Start for free",
  },
  {
    slug: "hospitality",
    label: "Hospitality",
    pageTitle: "Digital Menu Management, Made Easy",
    eyebrow: "HOSPITALITY",
    title: "Digital Menu Management, Made Easy",
    lede: "Static menu boards do not change instantly; it can be a long process. Static posters can be ignored. And as for those chalkboard special’s, some of your clients are convinced it's just decoration. What's the deal? Static content may not be seen and we all know the fact that **“If it is not seen, it does not sell”**.\n\nBirrung puts you in control of dynamic digital signage that can actually capture attention. Change your message instantly, launch a promotion, withdraw products your choice, all **“just a click away”**. You can create a completely new atmosphere, without printing anything or carrying USB. **Centrally manage and monitor all your screens without human relaince**. Gain more attention to your menu from clients thus more sales coming your way.",
    heroPrimary: "Get started",
    heroSecondary: "Contact us",
    image: breakfast,
    alt: "Fast-casual counter with three digital menu boards above the service line",
    stage: {
      boards: [
        {
          chip: "Breakfast is live",
          menu: "Breakfast",
          playing: "Morning board",
          image: breakfast,
          side: lunch,
          rows: [
            { name: "Breakfast", when: "until 11" },
            { name: "Lunch", when: "from 11" },
            { name: "Dinner", when: "from 5" },
            { name: "Bar", when: "from 4" },
          ],
        },
        {
          chip: "Lunch service on",
          menu: "Lunch",
          playing: "Midday specials",
          image: lunch,
          side: dinner,
          rows: [
            { name: "Breakfast", when: "done" },
            { name: "Lunch", when: "until 4" },
            { name: "Dinner", when: "queued" },
            { name: "Bar", when: "from 4" },
          ],
        },
        {
          chip: "Dinner menu live",
          menu: "Dinner",
          playing: "Evening service",
          image: dinner,
          side: pubTaps,
          rows: [
            { name: "Breakfast", when: "done" },
            { name: "Lunch", when: "done" },
            { name: "Dinner", when: "from 5" },
            { name: "Bar", when: "open" },
          ],
        },
        {
          chip: "Tap list updated",
          menu: "On tap",
          playing: "Pub board",
          image: pubTaps,
          side: motel,
          rows: [
            { name: "Lager", when: "fresh" },
            { name: "IPA", when: "2 left" },
            { name: "Stout", when: "on" },
            { name: "Cider", when: "chilled" },
          ],
        },
      ],
      side: pubTaps,
      sideAlt: "Pub bar with beer taps under digital drink special boards",
    },
    reviewsTitle: "What does our clients say",
    statsHead: {
      eyebrow: "On the menu",
      title: "What a digital menu changes",
      lede: "Order value, wait time, and the cost of reprinting a board. The figures sit with each number.",
    },
    stats: [
      { value: 100, text: "Elimination of recurring printing costs for seasonal menus and daily specials." },
      { value: 80, text: "Restaurants experienced an uplift in specific items promoted digitally." },
      { value: 74, text: "Customers say an easy-to-read digital menu is their top priority for a good experience." },
      { value: 50, text: "Of quick service restaurant (QSR) customers say digital menus influence their purchasing decision." },
      { value: 35, text: "Reduction in perceived wait times for customers waiting in line to order." },
      { value: 29, text: "Increase in average order value when using digital menu boards over static ones." },
    ],
    offline: {
      title: "No Internet?\nNo Problem\nLet's go Offline",
      lede: "We understand certain retail venues who share common internet, food trucks or temporary pop up counters love to have digital signage but getting reliable internet connection can be a challenge. This is the most common issue we hear from customers even today. Birrung solves exactly the same issue.",
      text: "**Birrung works offline.** Load your menu before you leave, plug the screen on site and you are ready. Next day or next event, your menu comes with you when you power on. That's peace of mind. You can play videos, animated content, whatever you feel like that will attract your customers. It's that simple. Load your menu before you leave, plug in a screen on site, and you're ready. When you move to the next market or festival, your menu comes with you.",
      note: "Offline playback is subject to compatible screens or media players. Please talk to our team if you need further clarifications.",
    },
    features: [
      {
        tag: "DYNAMIC MENUS",
        title: "Deal of the week or Special of the day..No Problem",
        text: "Nobody ever acted impulsively on purchasing something they could not see. That is why \"Eye Level is Buy Level\" has remained the golden rule of retail and hospitality for all eternity. If it is in their sights, then they will purchase it. If it is out of sight, then they won’t.\n\nWhether you are pitching your deal of the day, encouraging your customers to make the value combo decision, or making a desperate effort to sell off the last twelve portions of yesterday's special before they become today's headache, Birrung has got you sorted. Customize your displays dynamically, load an amazing still image or enticing video onto your display system, and see how sales increase magically without any printers or last-minute USB drives.",
        image: lunch,
        alt: "Wooden-framed digital menu board promoting a burger combo in a restaurant",
        button: "Claim free demo",
        beforeStats: true,
        images: [
          {
            image: cafeSpecials,
            alt: "Cafe digital board showing pastry and coffee specials",
          },
          {
            image: takeawayCounter,
            alt: "Shopping centre takeaway counter with digital menu boards",
          },
          {
            image: windowSpecials,
            alt: "Shop window digital signage promoting food specials",
          },
        ],
      },
      // {
      //   tag: "DAY-PARTING",
      //   title: "Need Day-part or Sessions, it’s no more a hassle",
      //   text: "Using a  USB stick to keep your menu up to date? So old-school. So…2003.  In the time you spent searching for your USB stick (hint: it’s hiding behind the register), your breakfast menu turned into your dinner menu. Oops…\n\nBirrung can schedule your menu and can change automatically as per your schedule. This ensures you show everything when necessary as per your choice. Set it only once, never touch it again, and we beg you to destroy that USB drive.",
      //   image: breakfast,
      //   alt: "Restaurant counter with ceiling-mounted digital menu boards for dayparts",
      //   button: "Get started",
      // },
      // {
      //   tag: "PUBS & BARS",
      //   title: "Tap lists that keep up with the pour",
      //   text: "Happy hour, guest taps, and sold-out lines change fast. Put the live pour list on every screen in the bar so guests see what is on tap before they order.\n\nSwap a beer, push a special, or clear a keg from one login. No reprinting chalkboard menus and no staff rewriting the board mid-service.",
      //   image: pubTaps,
      //   alt: "Beer taps under digital pub special boards",
      //   button: "Get started",
      // },
      // {
      //   tag: "MOTELS & LODGING",
      //   title: "Reception screens that welcome guests",
      //   text: "Motel and hotel reception is the first screen guests meet. Show check-in times, local tips, breakfast hours, and tonight's dining specials without printing a new flyer every morning.\n\nUpdate every lobby display from one place, whether you run a single motel or a small hospitality group.",
      //   image: motel,
      //   alt: "Motel reception desk with a digital welcome and dining specials screen",
      //   button: "Get started",
      // },
    ],
    whyTitle: "Why Hospitality Loves Birrung",
    whyLede: "Built for speed, appetite, and total control.",
    reasons: [
      { icon: "bolt", title: "Instant Updates", text: "Change prices, add items, or mark items sold out in real-time." },
      { icon: "clock", title: "Day-Parting", text: "Auto-switch menus for breakfast, lunch, and dinner." },
      { icon: "pin", title: "Multi-Location Control", text: "Manage screens across different franchise locations from one login." },
      { icon: "play", title: "Eye-Catching Animations", text: "Bring your food to life with subtle animations and videos." },
      { icon: "spark", title: "Social Media Integration", text: "Display user-generated content and positive reviews." },
      { icon: "tv", title: "Hardware Agnostic", text: "Works with your existing TVs or commercial displays." },
    ],
    faqs: [
      ["We already have screens, Do we require any special screens or Hardware?", "No, Birrung is hardware agnostic, Works on your existing smart screens. If your screens are not smart  we can provide you with a media player which connects your screens HDMI (input) port."],
      ["Does Birrung support Day-part or Session Scheduling?", "Absolutely! With Birrung, daypart scheduling is a breeze. Set your sessions once and content switches automatically . No USBs, No manual swaps &  No stress.Just sit back and let Birrung handle it for you, effortlessly!"],
      ["How quickly can we start using Birrung?", "Its as quick as making instant noodles ! Got your smart screens up and running? Just create your account, upload your content, generate activation codes, and you are live.  Please feel free to contact us if you have any queries. Our team is happy to assist you on this journey."],
    ],
    ctaTitle: "Ready to Modernize Your Menu?",
    ctaText: "Join thousands of successful restaurants enhancing their dining experience.",
    ctaButton: "Start free trial"
  },
  {
    slug: "corporate",
    label: "Corporate offices",
    pageTitle: "Reach decision-makers in professional environments.",
    eyebrow: "CORPORATE OFFICES",
    title: "Corporate Offices",
    lede: "From company announcements to KPIs and live updates — display everything that matters, in real time, across all office locations. Keep your teams informed, aligned, and engaged — without sending another email.",
    heroPrimary: "Claim 14-day free trial",
    heroSecondary: "Contact us",
    image: office,
    alt: "LVM office towers in Münster, Germany, photographed in 2026",
    stage: {
      boards: [
        {
          chip: "Town hall is live",
          menu: "Today's agenda",
          playing: "Visitor welcome",
          rows: [
            { name: "Standup", when: "9:00" },
            { name: "All-hands", when: "11:00" },
            { name: "Town hall", when: "16:00" },
            { name: "Visitors", when: "3" },
          ],
        },
        {
          chip: "Lobby screen updated",
          menu: "Reception",
          playing: "Welcome loop",
          rows: [
            { name: "Welcome", when: "guests" },
            { name: "Room B", when: "booked" },
            { name: "Next session", when: "11:00" },
            { name: "Wi-Fi", when: "live" },
          ],
        },
        {
          chip: "8 screens in sync",
          menu: "Floor screens",
          playing: "KPI board",
          rows: [
            { name: "Screens", when: "8 online" },
            { name: "KPI board", when: "live" },
            { name: "Safety week", when: "on" },
            { name: "Updated", when: "2m ago" },
          ],
        },
      ],
      side: office,
      sideAlt: "Glass office towers linked by a bridge in Münster, 2026",
    },
    reviewsTitle: "What our corporate clients say",
    statsHead: {
      eyebrow: "In the workplace",
      title: "What people retain when it is visual",
      lede: "Engagement, recall, and internal communication. Each figure names the study it comes from.",
    },
    stats: [
      { value: 85, text: "Employees feel more engaged when communication is visual.", source: "Source: ScreenCloud Workplace Report" },
      { value: 75, text: "Employees retain information better through visual content.", source: "Source: 3M Visual Systems Study" },
      { value: 60, text: "Companies report improved internal communication using digital signage.", source: "Source: Deloitte Digital Workplace Study" },
    ],
    features: [
      {
        tag: "WORKPLACE COMMUNICATION",
        title: "One Screen Complete Visibility.",
        text: "Birrung helps you broadcast company updates, dashboards, achievements, and announcements across all office screens. From reception to meeting rooms, every display becomes a communication channel.",
        image: office,
        alt: "Glass office towers linked by a bridge in Münster, 2026",
      },
    ],
    templates: {
      title: "Sleek Corporate Templates",
      text: "From safety alerts to CEO updates, find the perfect design.",
    },
    whyTitle: "Why Workplaces Choose Birrung",
    whyLede: "Everything you need to succeed.",
    reasons: reasons(screens),
    faqs: [
      ["Can we display live dashboards and KPIs?", "Yes, Birrung allows you to seamlessly integrate and display real-time dashboards and key performance indicators."],
      ["Can multiple offices be managed from one account?", "Absolutely. You can manage screens across different office locations globally from a single, centralized login."],
      ["Is it secure for internal company data?", "Yes, Birrung prioritizes security and offers enterprise-grade protection to ensure your internal data remains safe."],
      ["Can content be scheduled for different teams?", "Yes, you can target specific screens and schedule content so that different teams see relevant updates at the right time."],
      ["Does it support real-time updates?", "Yes, any changes you make in the dashboard are pushed to your screens in real-time."],
    ],
    ctaTitle: "Connect Your Team Today",
    ctaText: "Modernize your workplace communication.",
    ctaButton: "Get started",
  },
  {
    slug: "healthcare",
    label: "Healthcare",
    pageTitle: "Calmer Waiting Rooms, Smarter Communication, Happier Patients",
    eyebrow: "HEALTHCARE & HOSPITALS",
    title: "Calmer Waiting Rooms, Smarter Communication, Happier Patients",
    lede:
      "Waiting for service can be a rather stressful experience. Birrung Digital Signage makes the process of providing patients and their visitors with useful and informative content easy, comfortable, and hassle-free. Inform patients about waiting times, give directions, promote vaccination, conduct health awareness campaigns or post any other necessary information using screens instead of outdated posters and crowded noticeboards. Engaging and soothing visual content such as nature videos, health tips, local news will help your patients relax and pass the waiting time faster. Directional screens eliminate patient confusion and unnecessary consultations of receptionists, so patients are not late with appointments. Post any announcement you want for new patients, important service changes or any other announcements you want your patients to see.",
    heroPrimary: "Claim 14-day free trial",
    heroSecondary: "Contact us",
    image: healthcareHeroWaiting,
    alt: "Calm hospital waiting room with a wall screen showing wait times and soothing health content",
    hardwareBeforeFeatures: true,
    solutionAfterBeforeStats: true,
    stage: {
      boards: [
        {
          chip: "Queue updated",
          menu: "Waiting room",
          playing: "Health tips",
          rows: [
            { name: "Now serving", when: "A12" },
            { name: "Radiology", when: "15 min" },
            { name: "Pharmacy", when: "open" },
            { name: "Alerts", when: "clear" },
          ],
          image: healthcareQueueBoard,
          side: healthcareWayfindingLobby,
        },
        {
          chip: "Wayfinding is on",
          menu: "Directions",
          playing: "Department loop",
          rows: [
            { name: "Imaging", when: "level 2" },
            { name: "Paediatrics", when: "L1" },
            { name: "Cafe", when: "open" },
            { name: "Exit", when: "main" },
          ],
          image: healthcareKiosks,
          side: healthcareImagingDir,
        },
        {
          chip: "Notice pushed",
          menu: "Clinic notices",
          playing: "Visitor hours",
          rows: [
            { name: "Flu clinic", when: "today" },
            { name: "Visiting", when: "2–8" },
            { name: "Quiet", when: "please" },
            { name: "Updated", when: "just now" },
          ],
          image: healthcareVisitorNotice,
          side: healthcarePharmacyScreen,
        },
      ],
      side: healthcareWayfindingLobby,
      sideAlt: "Hospital lobby wayfinding screen with directions to departments and amenities",
    },
    reviewsTitle: "What our healthcare clients say",
    statsHead: {
      eyebrow: "In the waiting room",
      title: "What the data already shows",
      lede: "Vaccine uptake, wayfinding cost, wait frustration, and satisfaction. Each figure names the study it comes from.",
    },
    stats: [
      {
        value: 173,
        text: "NEJM evidence found that flu vaccine intake rose by a high number when patients in emergency watch a video or see the information",
        source: "",
      },
      {
        value: 4500,
        unit: " hrs",
        text: "As per Emory University Hospital study, lost patients and visitors cost a hospital an average of two full time staff a year just in giving directions",
        source: "",
      },
      {
        value: 75,
        text: "As per UK Design Council, patients said digital signage reduced their frustration during wait times",
        source: "",
      },
      {
        value: 18,
        text: "Northwestern Memorial Hospital claimed it has increased patient satisfaction levels when delays are announced timely",
        source: "",
      },
      {
        value: 24,
        text: "Only 1 in 4 Australian patients are informed how long they will wait. We strongly believe this has to change and real-time wait updates on digital screens can help keep patients informed.",
        source: "",
      },
    ],
    features: [
      {
        tag: "SCREEN MANAGEMENT",
        title: "Manage every screen from one place",
        text: "Management of digital screens is convenient and straightforward with our Birrung solution. Manage all your digital screens from a single dashboard in an easy-to-use interface. Schedule messages, send urgent notifications or update your staff about anything in a matter of seconds. Different messages for different locations, starting from welcoming messages in foyer, shift updates, safety messages and achievement announcements in the staff room. Ready to go templates and player software that runs 24/7 will save you time and effort to manage.",
        image: healthcareStaffBoard,
        alt: "Hospital staff room digital board showing shift updates, safety messages, and achievements",
        beforeStats: true,
      },
      {
        tag: "WAITING AREA EXPERIENCE",
        title: "Better communication starts with better visibility",
        text: "In a busy environment, essential communications can be lost. E-mails get left unread, posters get lost in the scenery and notice boards become full of obsolete information. The staff is overworked, patients are nervous and visitors are usually at a loss about which way to go. Digital displays show your messages right where people see them — in waiting rooms, corridors, reception foyers, elevators and staff room areas. Bright and animated displays naturally attract attention and help patients, visitors and staff see and recall the necessary information such as reminders of appointments and health campaigns.\n\nUnlike static printed matter, the digital display system can be updated instantly, meaning that it is up-to-date at any given time. You can update messages all day long, customize content according to the particular location and target group and react instantly to changes no matter if there is a delay in the clinic or an emergency situation. With time, screens turn into a reliable information source for people. With Birrung, every communication is instantly clear and updated.",
        image: healthcareClinic,
        alt: "Clinic waiting room with digital signage behind reception showing wait times and health notices",
        beforeStats: true,
        images: [
          {
            image: healthcareClinic,
            alt: "Clinic waiting room with digital signage behind reception showing wait times and health notices",
          },
          {
            image: healthcareCorridorCampaign,
            alt: "Hospital corridor with wall screens showing health campaigns and appointment reminders",
          },
        ],
      },
    ],
    whyTitle: "Why Clinics Choose Birrung",
    whyLede: "Digital signage for calmer waiting rooms and clearer care communication.",
    reasons: reasons(screens),
    faqs: [
      ["Can we display queue or token systems?", "Yes, Birrung allows seamless integration with most queue management systems to display real-time updates."],
      ["Is the system secure for healthcare environments?", "Absolutely. Birrung adheres to high security standards, ensuring no sensitive patient data is compromised."],
      ["Can multiple departments be managed separately?", "Yes, you can group screens by department (e.g., Radiology, Pediatrics) and tailor content for each specific area."],
      ["Can we update emergency alerts instantly?", "Yes, you can broadcast emergency alerts or critical announcements to all screens within seconds."],
      ["Will it work across multiple branches?", "Yes, you can manage screens across several clinic locations or hospital branches from a single dashboard."],
    ],
    ctaTitle: "Enhance Your Clinic",
    ctaText: "Calmer waiting rooms. Smarter communication. Happier patients.",
    ctaButton: "Learn more",
  },
  {
    slug: "education",
    label: "Education",
    pageTitle: "Smarter Screens for Smarter Campuses",
    eyebrow: "EDUCATION",
    title: "Smarter Screens for Smarter Campuses",
    lede:
      "In today’s world students or staff would seek instant access to information regardless of their location on campus. Birrung is a perfect solution for communication. It makes it possible to deliver daily announcements, timetabling changes, promotions of events and achievements of students without having to produce yet another poster. Information is controlled and managed through a user-friendly cloud-based portal. The administrators can change information instantly on one screen or many at once, plan communications in advance, and target content to specific buildings, faculties or grades.",
    heroPrimary: "Claim 14-day free trial",
    heroSecondary: "Contact us",
    image: educationHero,
    alt: "University atrium with a digital campus announcements board showing timetable changes and student highlights",
    hardwareBeforeFeatures: true,
    solutionAfterBeforeStats: true,
    stage: {
      boards: [
        {
          chip: "Notice sent",
          menu: "Campus today",
          playing: "Exam timetable",
          rows: [
            { name: "Exams", when: "9:00" },
            { name: "Events", when: "1:00" },
            { name: "Notices", when: "live" },
            { name: "Library", when: "open" },
          ],
          image: educationExamBoard,
          side: educationShuttle,
        },
        {
          chip: "Room change posted",
          menu: "Notices",
          playing: "Lecture board",
          rows: [
            { name: "Room change", when: "B12" },
            { name: "Lecture", when: "10:00" },
            { name: "Shuttle", when: "4:15" },
            { name: "Clubs", when: "6:00" },
          ],
          image: educationRoomChange,
          side: educationSocialFeed,
        },
        {
          chip: "Exam hall is live",
          menu: "Exam day",
          playing: "Hall A",
          rows: [
            { name: "Hall A", when: "seated" },
            { name: "Hall B", when: "11:00" },
            { name: "Results", when: "Friday" },
            { name: "Quiet zone", when: "on" },
          ],
          image: educationExamDay,
          side: educationLibrary,
        },
      ],
      side: educationShuttle,
      sideAlt: "Campus shuttle arrival board showing live transport times for students",
    },
    reviewsTitle: "What our education clients say",
    statsHead: {
      eyebrow: "On campus",
      title: "What the data already shows",
      lede: "Staff time, event turnout, print savings, and how students want to hear from you. Each figure names the school or campus it comes from.",
    },
    stats: [
      {
        value: 18,
        text: "George School Pennsylvania claims staff saved over 4 hours per week on timely communication",
        source: "",
      },
      {
        value: 40,
        text: "Guangzhou University Shahe Campus saw an increase in event attendance from students for events",
        source: "",
      },
      {
        value: 40,
        text: "Digital signage saved Georgia State University a whopping 40% in printing costs within just 12 months",
        source: "",
      },
      {
        value: 97,
        text: "Students prefer digital communication over any method",
        source: "",
      },
    ],
    features: [
      {
        tag: "SAFER CAMPUS",
        title: "Safer campuses Clearer wayfinding.",
        text: "Besides regular communications, digital signage enables the creation of a more efficient and safer environment on your campus. Emergency information and instructions can be conveyed instantaneously across all screens. Wayfinding maps for visitors and new students, transport arrival times, as well as live social media feeds can also be communicated through digital screens. Our solution scales from a single screen at a primary school to a full-scale university campus deployment.",
        image: educationSaferCampus,
        alt: "Students using a campus wayfinding screen with map, emergency info, and shuttle times",
        beforeStats: true,
      },
      {
        tag: "CAMPUS COMMUNICATION",
        title: "Digital Signage that keeps everyone in the Loop",
        text: "Whether it is a timetable update, a sports event or a vital safety announcement, your community of students needs to know about it immediately. Our digital signage system removes the mess of the bulletin boards and traditional posters with our eye-catching display panels that display the exact content in an instant. The content is instantly updated through your own PC and scheduled well in advance. Students, staff members and even visitors remain informed and connected.\n\nDigital signage goes beyond just sending out notifications and can help you create a more positive and safe school environment. From recognizing student successes to displaying artwork and sports accomplishments, greeting visitors in the reception area, and showing new parents how to navigate the campus, the possibilities are endless. Should an emergency situation arise, messages can be displayed on all screens so students know how to respond. Plus, because it cuts back on paper usage, it will also support your school’s environmental efforts.",
        image: educationLoopLobby,
        alt: "Campus Today digital board showing timetable update, sports match, student achievement, and a safety drill alert",
        beforeStats: true,
        photoClass: "is-screen-right",
      },
    ],
    whyTitle: "Why Campuses Choose Birrung",
    whyLede: "Digital signage that keeps every campus informed, safer, and paper-light.",
    reasons: reasons(screens),
    faqs: [
      ["Can we broadcast emergency alerts instantly?", "Yes, Birrung allows you to push emergency alerts and critical notifications to all campus screens immediately."],
      ["Can different departments manage their own screens?", "Absolutely. You can assign different permissions so each department can manage their respective displays while retaining central control."],
      ["Does it support campus-wide announcements?", "Yes, you can easily broadcast mass announcements, event details, and general information across the entire institution."],
      ["Can schedules be updated in real time?", "Yes, class schedules, exam timetables, and room changes can be updated instantly and reflected on the screens."],
      ["Is it easy for staff to use?", "Birrung is designed with an intuitive interface, allowing non-technical staff and administrators to manage content effortlessly."],
    ],
    ctaTitle: "Connect Your Campus",
    ctaText: "Smarter screens for smarter campuses.",
    ctaButton: "Get started",
  },
  {
    slug: "gyms",
    label: "Gyms and fitness",
    pageTitle: "Motivate More. Engage Members. Build Energy.",
    eyebrow: "GYMS & FITNESS",
    title: "A gym is not just about equipment — it's about energy and experience. Birrung helps fitness centers display class schedules, trainer profiles, and motivational content across screens.",
    lede: "Keep your members informed, inspired, and engaged every day.",
    heroPrimary: "Claim 14-day free trial",
    heroSecondary: "Contact us",
    image: gym,
    alt: "Sports hall De Klodde in Zele, Belgium, photographed in 2026",
    stage: {
      boards: [
        {
          chip: "Schedule updated",
          menu: "Class board",
          playing: "Tonight's classes",
          rows: [
            { name: "Spin", when: "6:00" },
            { name: "HIIT", when: "7:15" },
            { name: "Yoga", when: "8:00" },
            { name: "Box", when: "9:00" },
          ],
        },
        {
          chip: "Evening board is on",
          menu: "Tonight",
          playing: "Strength",
          rows: [
            { name: "Strength", when: "5:30" },
            { name: "Cycle", when: "6:15" },
            { name: "Stretch", when: "7:00" },
            { name: "Spots left", when: "4" },
          ],
        },
        {
          chip: "6 screens in sync",
          menu: "Floor screens",
          playing: "Membership",
          rows: [
            { name: "Screens", when: "6 online" },
            { name: "Promo", when: "membership" },
            { name: "Trainer", when: "on floor" },
            { name: "Updated", when: "just now" },
          ],
        },
      ],
      side: gym,
      sideAlt: "Sports hall in Zele, Belgium, 2026",
    },
    reviewsTitle: "What our gyms & fitness clients say",
    statsHead: {
      eyebrow: "On the floor",
      title: "What members already respond to",
      lede: "Workout attention, class turnout, and how long members stay. Each figure names the study it comes from.",
    },
    stats: [
      { value: 70, text: "Gym members engage more with visual content during workouts.", source: "Source: Fitness Industry Report" },
      { value: 60, text: "Gyms report better member retention using digital engagement tools.", source: "Source: Club Industry Report" },
      { value: 55, text: "Increase in class participation with digital schedule displays.", source: "Source: IHRSA Study" },
    ],
    features: [
      {
        tag: "IN-GYM EXPERIENCE",
        title: "Screens That Motivate and Inform",
        text: "Display class schedules, promotions, trainer highlights, and fitness content across your gym screens. Update instantly and keep your environment dynamic.",
        image: gym,
        alt: "Sports hall in Zele, Belgium, 2026",
      },
    ],
    whyTitle: "Why Gyms Choose Birrung",
    whyLede: "Everything you need to succeed.",
    reasons: reasons("Works with your existing TV's or Screens***"),
    faqs: [
      ["Can we update class schedules in real time?", "Yes, any changes to class timetables are reflected instantly across all your gym screens."],
      ["Can different branches be managed centrally?", "Absolutely. Manage all your gym locations from a single login, with the ability to push content to specific branches."],
      ["Will it work with our existing screens?", "Yes — Birrung works with your existing TVs or commercial displays. No hardware dependency, no extra purchases required."],
      ["Can we display promotional offers?", "Yes, easily create and display membership deals, personal training promotions, and seasonal campaigns on your screens."],
      ["Is it easy for staff to update content?", "Birrung's intuitive dashboard means any staff member can update content in minutes — no technical skills needed."],
    ],
    ctaTitle: "Energize Your Gym",
    ctaText: "Upgrade your member experience today.",
    ctaButton: "Start today",
  },
  {
    slug: "worship",
    label: "Places of worship",
    hardwareBeforeHowItWorks: true,
    solutionRestAfterHardware: true,
    pageTitle: "Welcome, Inform and Inspire everyone who walks through your doors",
    eyebrow: "PLACES OF WORSHIP",
    title: "Welcome, Inform and Inspire everyone who walks through your doors",
    lede: "We believe a place of worship is the heart of any community. It is where people come together, celebrate and support one another. Birrung helps you share the important stuff with clear, welcoming signage solutions. Whether that is service times, festival events, community news or just some words of encouragement it is all there. Bright images, video and messages all contribute to making everyone feel included, whether they are a regular or a first time visitor.",
    heroPrimary: "Get started now",
    image: worshipLobbyWelcome,
    alt: "Church foyer with a large digital welcome screen showing service times and community events",
    stage: {
      boards: [
        {
          chip: "Welcome screen live",
          menu: "Sunday services",
          playing: "Foyer welcome",
          image: worshipLobbyWelcome,
          side: worshipCommunityScreen,
          rows: [
            { name: "Morning", when: "9:00" },
            { name: "Late service", when: "11:00" },
            { name: "Guest coffee", when: "after" },
            { name: "Youth night", when: "Fri 6:30" },
          ],
        },
        {
          chip: "Events board updated",
          menu: "This week",
          playing: "Community events",
          image: worshipEventsKiosk,
          side: worshipLobbyWelcome,
          rows: [
            { name: "Prayer", when: "Tue 7pm" },
            { name: "Youth", when: "Fri 6:30" },
            { name: "Bible study", when: "Wed 6pm" },
            { name: "Volunteers", when: "signup" },
          ],
        },
        {
          chip: "Overflow feed ready",
          menu: "Live stream",
          playing: "YouTube link",
          image: worshipLiveStream,
          side: worshipEventsKiosk,
          rows: [
            { name: "Main hall", when: "live" },
            { name: "Hall B", when: "overflow" },
            { name: "Foyer", when: "mirror" },
            { name: "Kids wing", when: "queued" },
          ],
        },
      ],
      side: worshipEventsKiosk,
      sideAlt: "People viewing a community events and announcements screen in a church lobby",
    },
    reviewsTitle: "What our places of worship clients say",
    statsHead: {
      eyebrow: "In the congregation",
      title: "What a clear screen changes",
      lede: "Announcements people can read, volunteer sign-ups, and turnout for community events.",
    },
    stats: [
      { value: 400, text: "More views than static signs" },
      {
        value: 80,
        text: "Worship venues see younger members pursue better engagement with digital screens",
      },
      {
        value: 76,
        text: "Reduction in print-related costs with digital signage for churches",
      },
      {
        value: 61,
        text: "Churches saw an increase in donation drives when messages are delivered clearly",
      },
      {
        value: 49,
        text: "Places of worship use digital signage in some form",
      },
    ],
    features: [
      {
        tag: "YOUR MESSAGE",
        title: "Share what matters, your way",
        text: "Update your screens easily. Pre-load content for key occasions and manage one or multiple sites from a single easy to use dashboard. No printing, no old notices, everyone who comes along sees the right message at the right time. Your volunteers and staff will have far less admin to do and can devote more time to the actual community work.",
        image: worshipCommunityScreen,
        alt: "Digital community announcements board in a modern church lobby",
        beforeStats: true,
      },
      {
        tag: "COMMUNITY",
        title: "Keep the community connected all week",
        text: "Places of worship are busy well beyond weekly services. Youth groups, classes, festivals, fundraisers, food drives and volunteer rosters all need to reach the right people at the right time. Digital screens replace crowded noticeboards and paper flyers with clear, eye-catching updates that are easy to keep current.\n\nContent can be updated in minutes from one simple dashboard, so a last-minute change or a new event announcement goes up straight away. Add a QR code for online giving or event sign-ups, and the community can act on what they see.",
        image: worshipCommunity,
        alt: "Church foyer digital screen showing weekly community events, volunteer roster, and a QR code for sign-ups",
      },
      {
        tag: "LIVE STREAM",
        title: "Stream services live from YouTube or own Website in one click",
        text: "Broadcasting services live on Youtube has become a common practice. If you broadcast your services already or plan to broadcast prayers or events on YouTube, Birrung puts them on every screen in your building. Simply give a YouTube link, select the screens, and the stream begins live with one click. Great for overflow spaces, entryways, halls and children's spaces so that everyone can watch, even when the main venue is crowded.\n\nStream your own website? Some denominations already have a live page embedded on their own website. Simply insert your website URL into Birrung and the stream will be played across all screens, as seamlessly. This works perfectly for overflow spaces, entranceways, foyers, halls and children's spaces, so the congregation can view, when the venue is packed.",
        image: worshipLiveStream,
        alt: "Congregation watching a live worship stream on screens inside a cathedral sanctuary",
        video: "/videos/church.mov",
      },
      {
        tag: "WAYFINDING",
        title: "Help everyone find their way",
        text: "Places of worship often have a lot of space: main halls, prayer rooms, classrooms, offices, kitchens, and car parks. Having screens running Birrung in entrances and passageways provide immediate orientation, pointing towards the facilities and services they need. Guide the way to today's service, a wedding or a funeral, a community event, an accessible entrance, a toilet or shoe and ablution area with maps, arrows and multilingual signage.\n\nIt is totally set and forget. Set up schedules for all your events in advance, and Birrung will update the screens live throughout the day and can change content automatically. Unlike other systems, the displays remain on screen when offline, so visitors will not be left staring in confusion.",
        image: worshipWayfinding,
        alt: "Family checking a foyer wayfinding screen with map, arrows, and multilingual directions to halls and facilities",
        photoClass: "is-wayfinding",
      },
    ],
    whyTitle: "Why Birrung?",
    whyLede: "Digital signage for places of worship.",
    reasons: reasons(screens),
    faqs: [
      ["Can we show YouTube or website live streams?", "Yes. Add a YouTube link or your own website URL and play the stream across selected screens with one click."],
      ["Can we use QR codes for giving or sign-ups?", "Yes. Add QR codes to any screen so people can give online or register for events on the spot."],
      ["Do screens keep playing when the internet drops?", "Yes. Birrung keeps scheduled content on screen when offline, then syncs when you are back online."],
      ["Can volunteers manage content without training?", "Yes. The dashboard is built for non-technical staff and volunteers to update screens in minutes."],
    ],
    ctaTitle: "Connect your community",
    ctaText: "Empower your congregation today.",
    ctaButton: "Get started",
  },
];

export function industryBySlug(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}
