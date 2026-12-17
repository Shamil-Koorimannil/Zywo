export type Glass = "panes" | "orb" | "ribbon" | "layers";

export const services: { slug: string; title: string; summary: string; glass: Glass; items: [string, string][] }[] = [
  {
    slug: "brand", title: "Brand identity", glass: "panes",
    summary: "Logos, packaging and guidelines that make your brand hard to ignore.",
    items: [
      ["Positioning", "Who you are for, what you stand for, and which message leads."],
      ["Visual identity", "Logo, colour, type and rules that hold together everywhere."],
      ["Packaging", "Packs people notice on the shelf and keep on the table."],
      ["Print and outdoor", "Posters, billboards and store fronts."],
    ],
  },
  {
    slug: "ads", title: "Performance ads", glass: "orb",
    summary: "Meta and Google campaigns built on data, tuned every month.",
    items: [
      ["Market research", "Search demand, competitors and customers, studied before you spend."],
      ["Campaign planning", "A clear path from first look to purchase, with a budget for each step."],
      ["Media buying", "Meta and Google ads, tracked against goals we agree together."],
      ["Landing pages", "Tested and refined so more visitors become customers."],
    ],
  },
  {
    slug: "film", title: "Film and motion", glass: "ribbon",
    summary: "Ad films, AI ads and reels that hold attention to the last frame.",
    items: [
      ["Ad films", "Concept, script, shoot, edit and grade under one roof."],
      ["AI ad films", "Scenes a camera cannot reach, made quickly and directed with care."],
      ["3D and motion", "Product renders and animation that show the detail."],
      ["Social content", "Calendars, shoots, captions and posting, handled for you."],
    ],
  },
  {
    slug: "web", title: "Web and platforms", glass: "layers",
    summary: "Fast websites and online stores that work as hard as your ads.",
    items: [
      ["Websites", "Custom design and build, quick on every phone."],
      ["Online stores", "Product pages and checkout that are easy to use."],
      ["SEO", "Search visibility that builds over time."],
    ],
  },
];

export type Package = {
  slug: string; name: string; tagline: string; description: string; glass: Glass;
  /** Name of the package this one builds on, with the parts it carries over. */
  base?: { name: string; items: string[] };
  features: { title: string; points: string[] }[];
  outcomes: string[];
  note: { title: string; body: string };
};

/* Wording from the Zywo India packages sheet. Prices are left out on purpose. */
export const packages: Package[] = [
  {
    slug: "social-media-design-support", name: "Social media + design support", glass: "panes",
    tagline: "Content, posting and design, handled",
    description: "Your brand, consistently present and beautifully designed. Content, posting, shoots and fast design support from one team.",
    features: [
      { title: "Social media handling and posting", points: ["We handle your social media profiles end to end", "Planned content calendar, so you never miss a post", "Regular, on-time posting with a consistent brand look"] },
      { title: "Content creation", points: ["Ideas, captions and creatives built around your audience", "Content planned to match your brand and goals", "A healthy mix of formats to keep your page active"] },
      { title: "Shoots", points: ["Professional content shoots for your brand", "Original visuals instead of generic stock images", "Shoots planned around your content calendar"] },
      { title: "Design support", points: ["Delivery in just 1 to 3 days for every request", "Up to 3 requests can run at the same time", "Brand-consistent designs whenever you need them"] },
    ],
    outcomes: [
      "Content, shoots and design under one roof, with no juggling vendors",
      "Fast 1 to 3 day design delivery, so campaigns never wait",
      "A consistent, professional brand image across every platform",
      "The output of a full creative team at one fixed monthly fee",
      "More of your time free to focus on running your business",
    ],
    note: { title: "Design turnaround", body: "Up to 3 design requests can be active at a time. If more than 3 requests are raised, delivery time will increase." },
  },
  {
    slug: "complete-digital-partnership", name: "Complete digital partnership", glass: "ribbon",
    tagline: "Your full digital growth engine",
    description: "Everything your brand needs to grow online: marketing, website, content and design, backed by a dedicated team.",
    features: [
      { title: "Performance marketing", points: ["Data-backed ad management on Meta and Google", "Built to make every rupee of your ad spend count", "Tracking and monthly optimisation for better results"] },
      { title: "SEO", points: ["Get found when customers search for you", "Grow organic traffic without paying per click", "Steady, long-term visibility for your brand"] },
      { title: "Social media management", points: ["Complete handling and regular posting", "Content creation planned around your brand", "Active, consistent presence on your channels"] },
      { title: "Design services", points: ["All your design work by our in-house team", "Ad creatives, social posts and brand visuals", "Consistent look across every touchpoint"] },
      { title: "E-commerce website", points: ["A complete online store, built and provided for you", "Ready to sell your products online", "Works together with your ads and SEO"] },
      { title: "Dedicated staff", points: ["A dedicated team member for your account", "One clear point of contact, so your work stays easy", "Faster communication and quicker execution"] },
      { title: "1 complimentary shoot", points: ["A shoot included in the partnership", "Fresh visuals for your website, ads and social media"] },
    ],
    outcomes: [
      "One partner for your entire digital presence, not several agencies",
      "A website that sells, with marketing that brings the customers",
      "Ads, SEO, content and design working together as one plan",
      "A dedicated team member who knows your business",
      "One predictable monthly fee, with no surprises",
    ],
    note: { title: "Billed separately", body: "Ad spend is billed separately and directly to the client. Any shoots beyond the complimentary shoot are charged extra." },
  },
  {
    slug: "360-partnership", name: "360° partnership", glass: "layers",
    tagline: "The full 360° growth partnership",
    description: "Our most complete offering: everything in Complete digital partnership, plus campaigns, data-driven decisions and media support.",
    base: { name: "Complete digital partnership", items: ["Performance marketing", "SEO", "Social media management", "Design services", "E-commerce website", "Dedicated staff"] },
    features: [
      { title: "4 campaigns a year", points: ["A proper campaign every 3 months", "Planned and executed by our team", "Strategy, creatives and rollout handled for you", "Keeps your brand in the spotlight all year"] },
      { title: "Data-driven decisions", points: ["We study all your data, sales and beyond", "Every marketing decision backed by real numbers", "Spend goes where it performs best", "Marketing that keeps improving as we learn"] },
      { title: "Media support", points: ["Shoots provided whenever you need them", "Fresh, high-quality content for campaigns", "Visuals that keep your brand premium"] },
      { title: "2 dedicated staff", points: ["Two dedicated team members on your account", "Even more focus, speed and attention", "A team that truly understands your business"] },
    ],
    outcomes: [
      "A complete growth partner: strategy, execution, media and data in one",
      "Four planned campaigns a year, so you never go quiet in the market",
      "Decisions based on your real data, not guesswork",
      "Two dedicated people who know your brand inside out",
      "The most complete level of support we offer",
    ],
    note: { title: "Billed separately", body: "Variable costs such as ad spend, campaign channel costs (including outdoor advertising), anchor payments and any additional shoots are charged separately. Marketing strategy and execution are fully handled by us." },
  },
];

export const steps = [
  { title: "Read the data", detail: "We look at customer behaviour, competitor activity and past performance to see where your brand has room to grow." },
  { title: "Set the strategy", detail: "We decide who to reach, what your brand should stand for and which message leads. Then we agree how to measure success." },
  { title: "Define the look", detail: "We turn the strategy into clear rules for colour, type, imagery and layout, so people recognise you in every format." },
  { title: "Launch and measure", detail: "We make the work, launch it and check the results against the goals we set. That tells us what to keep and what to refine." },
];
