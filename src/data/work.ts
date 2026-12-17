export type Work = { alt: string; link?: string; reel?: boolean };

export type Project = {
  slug: string;
  client: string;
  title: string;
  kind: string;
  summary: string;
  scope: string[];
  images: Work[];
  story?: { heading: string; body: string }[];
};

/** `logo` is the file name in public/clients. */
export type Brand = Project & { logo: string };

const post = (id: string) => `https://www.instagram.com/p/${id}/`;
const reel = (id: string) => `https://www.instagram.com/reel/${id}/`;

/* One idea, carried across posters, film and outdoor. Artwork: public/work/<slug>/<n>-{640,1280}.webp, in this order. */
export const campaigns: Project[] = [
  {
    slug: "irumb-karimbaakum", client: "Coolcane", title: "Irumb Karimbaakum", kind: "Brand and launch campaign",
    summary: "Even iron turns to sugarcane. Sworn enemies share a bottle, and street juice becomes a brand.",
    scope: ["Brand strategy", "Bottle design", "Campaign film", "3D ads"],
    images: [
      { alt: "Two birds share a Coolcane bottle in a nest" },
      { alt: "A tiger and a deer share Coolcane in a meadow" },
      { alt: "A mongoose and a snake drink Coolcane at a table" },
      { alt: "Two rival football fans holding Coolcane bottles" },
      { alt: "Irumb Karimbaakum campaign lettering in Malayalam" },
    ],
    story: [
      { heading: "The challenge", body: "Sugarcane juice in South India is a quick street refreshment, and people worry about hygiene. Coolcane seals natural juice inside a sugarcane-shaped bottle. The brand had to earn trust without losing the taste people love." },
      { heading: "The idea", body: "Coolcane is so sweet it can soften the hardest heart. “Irumb Karimbaakum”, even iron turns to sugarcane, gave us a world where famous rivals sit down and share a bottle." },
      { heading: "The rollout", body: "The campaign ran on billboards, at the point of sale and in social reels that mixed 3D product motion with local humour." },
    ],
  },
  {
    slug: "manjayellam-mouzy-alla", client: "Mouzy Avil Milk", title: "Manjayellam Mouzy Alla", kind: "Brand protection campaign",
    summary: "Not everything yellow is Mouzy. A sharp, funny answer to the copycats.",
    scope: ["Brand defence strategy", "Visual identity", "Posters", "Video ads"],
    images: [
      { alt: "A yellow apple under the Mouzy headline" },
      { alt: "A bitter gourd inside a banana peel" },
      { alt: "A painter covering a wall in Mouzy yellow", link: post("DRmX95cEx7b") },
      { alt: "A flock of yellow sheep warning of franchise scams" },
      { alt: "Manjayellam Mouzy Alla campaign lettering in Malayalam" },
    ],
    story: [
      { heading: "The challenge", body: "Mouzy’s signature yellow made it famous across Kerala. Then came copycat stores with the same yellow fronts, and loyal customers walked into the wrong shop." },
      { heading: "The idea", body: "We borrowed a familiar proverb. “Not everything that glitters is gold” became “Manjayellam Mouzy Alla”: not everything yellow is Mouzy." },
      { heading: "The rollout", body: "Typographic posters, store fronts, roadside placements and fast reels taught people to spot the real thing, with wit instead of warnings." },
    ],
  },
  {
    slug: "lamarkk-ponnoli", client: "Lamar Tiles & Sanitary", title: "Lamarkk Ponnoli", kind: "Retail brand campaign",
    summary: "Golden light for the rooms you keep for yourself. A showroom sold as a destination.",
    scope: ["Brand strategy", "Photography", "Performance ads"],
    images: [
      { alt: "A red claw-foot bathtub in a dark room" },
      { alt: "A moon reflected in a black bathtub for Ramadan" },
      { alt: "A bathroom in warm light" },
      { alt: "Lamarkk Ponnoli campaign lettering in Malayalam" },
    ],
    story: [
      { heading: "The challenge", body: "Tiles and sanitary ware sell on price in South India, often from showrooms that feel like warehouses. Lamar had the products. It needed a language to match them." },
      { heading: "The idea", body: "“Lamarkk Ponnoli” brings golden light to Lamar. A home is shaped by the surfaces you touch and the quiet rooms you make for yourself." },
      { heading: "The rollout", body: "Dark, cinematic images with one product per frame turned a practical errand into something people look forward to." },
    ],
  },
  {
    slug: "mouzy-yullappol-oonenthin", client: "Mouzy Avil Milk", title: "Mouzy yullappol oonenthin?", kind: "Repositioning campaign",
    summary: "Why have lunch when you have Mouzy? An evening treat becomes a meal in a glass.",
    scope: ["Consumer research", "Social reels", "Campus activation"],
    images: [
      { alt: "The Mouzy mascot hands a drink to a traveller" },
      { alt: "Construction workers share Mouzy at lunch" },
      { alt: "A family scene with a thought bubble about lunch" },
      { alt: "A wedding feast with Mouzy on the table" },
      { alt: "Mouzy yullappol oonenthin campaign lettering in Malayalam" },
    ],
    story: [
      { heading: "The challenge", body: "Avil milk was something you had in the late afternoon. Mouzy wanted a place in the lunch rush." },
      { heading: "The idea", body: "Banana, milk and roasted rice flakes already make a meal. So we asked a cheeky question: when you have Mouzy, why bother with lunch?" },
      { heading: "The rollout", body: "Reels, campus promotions and short workplace comedies took the line to students and young professionals." },
    ],
  },
];

/* Everyday work, brand by brand: packaging, posts, reels and posters. */
export const brands: Brand[] = [
  {
    slug: "y69", logo: "y69", client: "Y69", title: "Designed for every day", kind: "Identity and packaging",
    summary: "Two wide eyes, four loud colours, and packaging you spot from across the street.",
    scope: ["Visual identity", "Packaging", "Illustration"],
    images: [
      { alt: "Stacked Y69 Mart tubs on yellow" }, { alt: "Patterned Y69 paper cups on pink" }, { alt: "Y69 food truck with packaging range" },
      { alt: "Three Y69 tubs with eyes floating on yellow" }, { alt: "Y69 stacked food illustration" }, { alt: "A hand holding a Y69 cup" }, { alt: "Y69 hot dog illustration" },
    ],
  },
  {
    slug: "coolcane", logo: "coolcane", client: "Coolcane", title: "Filled with energy", kind: "Reels, illustration and outdoor",
    summary: "Sugarcane juice with a character of its own, from the bottle to the billboard.",
    scope: ["3D reels", "Illustration", "Outdoor", "Social media"],
    images: [
      { alt: "An ant on a Coolcane bottle in the grass", link: reel("DSh2A_UCNV7"), reel: true },
      { alt: "Coolcane mascot illustration" },
      { alt: "Juice poured into Coolcane bottles", link: reel("DUiTKqaExNU"), reel: true },
      { alt: "Children swinging on a Coolcane bottle", link: post("DRBZV00kxZV") },
      { alt: "Coolcane sugarcane illustration" },
      { alt: "Coolcane billboards in a station" },
    ],
  },
  {
    slug: "mouzy", logo: "mouzy", client: "Mouzy Avil Milk", title: "Flavouring the hunger", kind: "Social media",
    summary: "A cheeky mascot, one shade of yellow, and something to say about everything.",
    scope: ["Social media", "Character design", "Festive posts"],
    images: [
      { alt: "Diet avil milk posts on a phone" },
      { alt: "Mouzy Eid greeting with the mascot on a moon" },
      { alt: "Mouzy election result social post", link: post("DX6ufcmk6zZ") },
      { alt: "Voters looking at Mouzy posters on a wall" },
      { alt: "Mouzy meal in a glass social posts", link: post("DWjrZiyk_Uc") },
    ],
  },
  {
    slug: "indomie", logo: "indomie", client: "Indomie", title: "Happiness, ready in minutes", kind: "Social media",
    summary: "One bowl of noodles, a whole calendar of moments.",
    scope: ["Social media", "Creative direction", "Festive posts"],
    images: [
      { alt: "Heart-shaped plate of Indomie noodles" },
      { alt: "Indomie noodles served from an Easter egg", link: post("DWvTEw_Eps_") },
      { alt: "Indomie vegetable flavour pack", link: post("DX9RDMQS84y") },
      { alt: "Indomie bowl with a crescent spoon for Eid", link: post("DWEhlfvkoId") },
      { alt: "Indomie chocolate flavour April fool post", link: post("DWliAdCklqE") },
      { alt: "Indomie special chicken social posts" },
    ],
  },
  {
    slug: "lamar", logo: "lamar", client: "Lamar Tiles & Sanitary", title: "Transform your spaces", kind: "Product posters",
    summary: "One product, one dark room, one beam of light.",
    scope: ["Art direction", "Product visuals", "Posters"],
    images: [
      { alt: "A shower panel framed by leaves" }, { alt: "A brass floor drain" }, { alt: "A black kitchen tap framed by leaves" },
      { alt: "A red claw-foot bathtub in a dark room" }, { alt: "A moon reflected in a black bathtub for Ramadan" }, { alt: "A bathroom in warm light" },
    ],
  },
  {
    slug: "shairan-cafe", logo: "shairan-cafe", client: "Shairan Cafe", title: "Be bold, Irani brewed", kind: "Food photography and reels",
    summary: "Low light, warm buns and the feeling of an old Irani cafe.",
    scope: ["Food photography", "Reels", "Art direction"],
    images: [
      { alt: "Shairan Cafe kunafa bun", link: post("DS-F8Wck1Cd") },
      { alt: "A gloved hand holding a pistachio kunafa bun", link: reel("DSZ-9FKE4Pg"), reel: true },
      { alt: "Shairan Cafe nutty brownie", link: post("DVQqxYeE4sT") },
      { alt: "Shairan Cafe bun muska", link: post("DTDRqqIDA8B") },
      { alt: "Shairan Cafe kunafa", link: post("DVxWajVk-qv") },
      { alt: "Men are simple, a Shairan Cafe reel", link: reel("DVu3Tuwk4Rr"), reel: true },
    ],
  },
  {
    slug: "edhwi", logo: "edhwi", client: "Edhwi", title: "A lifestyle choice", kind: "Product and social",
    summary: "Everyday kitchen staples, shown with the care you cook with.",
    scope: ["Product photography", "Reels", "Social media"],
    images: [
      { alt: "Hands reaching for a bottle of Edhwi oil", link: post("DUprL6mDFzz") },
      { alt: "Edhwi vermicelli pack with dishes", link: post("DWjEgKiGAoS") },
      { alt: "Sweet Edhwi vermicelli on a plate", link: reel("DTxnkS2EmCE"), reel: true },
      { alt: "A pot of payasam made with Edhwi vermicelli", link: reel("DUh_B0cjCSn"), reel: true },
      { alt: "Edhwi noughts and crosses Valentine post", link: post("DUtHP2gjq19") },
      { alt: "Edhwi vermicelli cooked with vegetables", link: post("DT4ou14ElEA") },
    ],
  },
  {
    slug: "trace", logo: "trace", client: "Trace", title: "Manifest your desires", kind: "Education and admissions",
    summary: "Admissions, exams and big days, told in one purple voice.",
    scope: ["Social media", "Admission posts", "Print"],
    images: [
      { alt: "Students climbing a chalk line for admissions", link: post("DWijcODEpNX") },
      { alt: "Raised hands for Indian Army Day" },
      { alt: "Purple puzzle pieces with a lantern for Eid", link: post("DWEe2mwAZgZ") },
      { alt: "A dumbbell made of books for World Health Day", link: post("DW0gQkikRYz") },
      { alt: "Santa Claus for Trace Christmas", link: post("DSpmRF1AU2Z") },
      { alt: "Trace Brain File scholarship exam poster", link: post("DWV3qoKkUz6") },
      { alt: "Trace SSLC classes starting soon poster", link: post("DVyDV_lEZ-n") },
    ],
  },
];

export const projects: (Project | Brand)[] = [...campaigns, ...brands];

/** The pinned scene on the home page. */
export const featured: Project[] = [...campaigns.slice(0, 3), brands[0]];
