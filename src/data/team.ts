export type TeamMember = {
  name: string;
  slug?: string;
  photo?: string;
  role?: string;
  specialty?: string;
  bio?: string;
  position?: string;
  instagram?: string;
  linkedin?: string;
};

export const teamMembers: TeamMember[] = [
  {
    name: "Rayan Hany", slug: "rayan-hany", photo: "rayan", role: "Founder & CEO", specialty: "Brand strategy & creative direction",
    bio: "Rayan founded Zywo and leads its strategy and creative direction. He brings research, design, and production together so the team can turn a clear brand position into work people remember.",
    instagram: "https://www.instagram.com/rayan_hany_a/", linkedin: "https://www.linkedin.com/in/rayan-hany-a-66320929b/",
  },
  {
    name: "Anfas A", slug: "anfas", photo: "anfas", role: "Operation Manager", specialty: "Project coordination & studio operations",
    bio: "Anfas keeps projects moving at Zywo. He coordinates schedules and handoffs across teams, tracks deadlines, and makes sure everyone knows what needs to happen next.",
    instagram: "https://www.instagram.com/anfa.s.__/", linkedin: "https://www.linkedin.com/in/anfas-a-644903361/",
  },
  {
    name: "Shamil Koorimannil", slug: "shamil-koorimannil", photo: "shamil", role: "Technical Head", specialty: "Web, apps & automation",
    bio: "Shamil leads Zywo’s technical work across websites, mobile apps, and AI-assisted development. He turns complex briefs into practical products and automates repetitive steps so the team can spend more time building.",
    instagram: "https://www.instagram.com/shamil_koorimannil/", linkedin: "https://www.linkedin.com/in/shamil-koorimannil-b48a852a0",
  },
  {
    name: "Swali", slug: "swali", photo: "swali", role: "DOP & AI Ad Specialist", specialty: "Cinematography & AI ad production", position: "object-bottom",
    bio: "Swali shapes the look and rhythm of Zywo’s video and AI ad work. He takes ideas from storyboard to final cut, working across cinematography, editing, color, and motion graphics.",
    instagram: "https://www.instagram.com/swaallliii/",
  },
  {
    name: "Hadhi Saleel", slug: "hadhi-saleel", photo: "hadhi", role: "Social Media Manager", specialty: "Content planning & social media",
    bio: "Hadhi manages social media for Zywo’s clients. He plans content calendars, coordinates publishing, and uses audience feedback and performance data to decide what to post next.",
    instagram: "https://www.instagram.com/hadhii_saleel/",
  },
  {
    name: "Fidha", slug: "fidha", photo: "fidha", role: "Graphic Designer", specialty: "Brand identity & digital design", position: "object-bottom",
    bio: "Fidha designs brand identities, social content, and digital layouts. She pays close attention to typography and composition so a brand feels consistent wherever people encounter it.",
    instagram: "https://www.instagram.com/fiedhhha/",
  },
  {
    name: "Adnan", slug: "adnan", photo: "adnan", role: "Graphic Designer", specialty: "Campaign graphics & visual design",
    bio: "Adnan turns campaign ideas into graphics for social and digital channels. His work focuses on clear layouts, strong visual hierarchy, and adapting each design to where it will be seen.",
    instagram: "https://www.instagram.com/_a_d__n_a_n_/",
  },
  {
    name: "Shamil VT", slug: "shamil", photo: "shamil-vt", role: "Video Editor", specialty: "Video editing & post-production",
    bio: "Shamil VT shapes raw footage into edits for campaigns and social channels. He uses pacing, sound, and shot selection to keep the story clear from the opening frame to the final cut.",
  },
  { name: "Favas" },
];

export const teamProfiles = teamMembers.filter(
  (member): member is TeamMember & { slug: string; photo: string; role: string; specialty: string; bio: string } =>
    Boolean(member.slug && member.photo && member.role && member.specialty && member.bio),
);

export function teamPortrait(photo: string) {
  return `/images/team/portrait-${photo}.webp`;
}
