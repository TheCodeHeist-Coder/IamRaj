// ── Moments & Memories data ─────────────────────────────────────────────────
// Everything shown on the /moments page comes from this file, so adding a new
// hackathon, event, community role, certificate or photo never needs a UI change.
//
// Put files under /public and reference them from the site root:
//   public/images/moments/hackathons/   cover images and photos per hackathon
//   public/images/moments/events/       event photos and posters
//   public/images/moments/communities/  community photos
//   public/images/moments/gallery/      photos for the Gallery grid
//   public/certificates/moments/        certificate images (.webp/.jpg) or PDFs
// e.g. coverImage: "/images/moments/events/mergio-cover.webp"
//
// Prefer .webp (or .jpg) at roughly 1600px on the long edge. Giving `width` and
// `height` on a photo lets the page reserve its space before it loads.
//
// Only add things that really happened — every field below except `id`,
// `title` and `summary` is optional, so leave out anything you don't know.

export type Photo = {
  src: string
  alt: string
  caption?: string
  width?: number
  height?: number
}

export type ExternalLink = {
  label: string
  href: string
}

export type Metric = {
  label: string // e.g. "Participants"
  value: string // e.g. "250+"
}

/** One hackathon, event, or community role. */
export type Entry = {
  id: string
  title: string
  summary: string // one or two lines for the card
  organization?: string
  role?: string // "Main Organizer & Host", "Participant", "Full Stack Developer"…
  date?: string // free text: "Dec 2026", "Feb 19–22, 2026"
  duration?: string // "1 month", "36 hours"
  location?: string // "KNIT Sultanpur", "Online"
  description?: string // longer text for the detail view
  responsibilities?: string[]
  highlights?: string[] // key activities and outcomes
  metrics?: Metric[] // only real numbers
  team?: string[] // teammates or organizing team
  teamName?: string // hackathons
  projectName?: string // hackathons
  result?: string // "Winner", "Finalist", "Top 10"… leave out for plain participation
  coverImage?: string
  photos?: Photo[]
  posters?: Photo[]
  certificateId?: string // id of a certificate in `achievements`
  links?: ExternalLink[]
  featured?: boolean // events: shown as a large card at the top
}

export type Certificate = {
  id: string
  title: string
  issuer: string
  file: string // image or PDF path
  type: "image" | "pdf"
  thumbnail?: string // image to show on the card; PDFs without one show an icon
  date?: string
  event?: string
}

export type GalleryPhoto = Photo & {
  event?: string // shown under the caption, e.g. "Mergio 2026"
}

// ── A. Hackathons & Competitions ───────────────────────────────────────────
export const hackathons: Entry[] = []

// ── B. Events & Leadership ─────────────────────────────────────────────────
export const events: Entry[] = [
  {
    id: "mergio-2026",
    title: "Mergio",
    summary:
      "A month-long winter open-source programme by GDG on Campus KNIT Sultanpur, open to everyone, that connects students with real repositories, maintainers and mentors.",
    organization: "GDG on Campus KNIT Sultanpur",
    role: "Main Organizer & Host",
    date: "2026",
    duration: "1 month",
    description:
      "Mergio helps students take their first real steps into open source. Contributors work on production repositories through real Git workflows, maintainers grow their contributor communities, and mentors guide reviews. Every contribution is tracked by a merit-based scoring system and shown on a public leaderboard.",
    responsibilities: [
      "Organizing and hosting the programme as part of the GDG on Campus KNIT team",
      "Building and redesigning the Mergio website at mergio.in",
    ],
    featured: true,
    links: [
      { label: "mergio.in", href: "https://mergio.in" },
      { label: "GitHub", href: "https://github.com/mergio-org/Mergio-26" },
    ],
  },
]

// ── C. Community & Volunteering ────────────────────────────────────────────
export const communities: Entry[] = [
  {
    id: "gdg-knit",
    title: "GDG on Campus KNIT Sultanpur",
    summary:
      "Full Stack Developer in the Google Developer Groups chapter at Kamla Nehru Institute of Technology, Sultanpur.",
    organization: "Google Developer Groups",
    role: "Full Stack Developer",
    location: "KNIT Sultanpur",
    responsibilities: [
      "Building club projects as a Full Stack Developer",
      "Collaborating with peers on club projects and technical sessions using the MERN / Next.js stack",
    ],
  },
]

// ── D. Achievements & Recognition ──────────────────────────────────────────
export const achievements: Certificate[] = []

// ── Gallery ────────────────────────────────────────────────────────────────
export const gallery: GalleryPhoto[] = []
