export interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  /** Omit for private repos; set privateRepo to show a "Private repo" note instead. */
  githubUrl?: string;
  privateRepo?: boolean;
  demoUrl?: string;
  /** Overrides the demo button's auto-detected label (Devpost / YouTube / Demo). */
  demoLabel?: string;
  /** Which row on the home page the project sits in. Defaults to "personal". */
  category?: "personal" | "professional";
  /** Button in the detail screen linking back to the matching About-page row. */
  aboutLink?: { href: string; label: string };
  accentColor: string;
  /** Flip to true to promote a project into the "Spotlight" story popup. */
  spotlight?: boolean;
  /** Required when spotlight is true; unused otherwise. */
  story?: ProjectStory;
  /** Optional gallery strip shown in the spotlight popup. */
  images?: ProjectImage[];
  /** Cover art shown in the project cluster. Falls back to an accent-color swatch when unset. */
  coverImage?: string;
  /** Alt text for coverImage; falls back to `${title} cover art` when omitted. */
  coverAlt?: string;
  /** Optional video for the detail screen's banner — takes priority over coverImage there when set (the sleeve card still always uses coverImage). Plays muted, looping, no controls. */
  coverVideo?: string;
  /** Optional still image for the detail screen's banner, when it should differ from coverImage (e.g. coverImage is a logo used on the sleeve, bannerImage is a real screenshot shown when opened). Priority: coverVideo > bannerImage > coverImage. */
  bannerImage?: string;
  /** Alt text for bannerImage; falls back to `${title} screenshot` when omitted. */
  bannerAlt?: string;
  /** Set true to keep the project in data but leave it out of the visible project display. */
  hidden?: boolean;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectStory {
  subtitle: string;
  role?: string;
  /** Optional second meta line (stack, dates). */
  timeline?: string;
  blocks: StoryBlock[];
}

export type StoryBlock =
  | { type: "text"; heading?: string; body: string }
  | { type: "callout"; label: string; body: string; href?: string; linkLabel?: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "video"; src: string; caption?: string };

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  /** Company site; when set, the company name links to it. */
  url?: string;
  /** Tech/topic chips shown under the role's bullets. */
  tags?: string[];
  /** Anchor id for the company's About-page row; set it on the first role of the company. */
  anchor?: string;
  /** Project write-up for this role, linked from the About page. */
  project?: { id: string; title: string };
}

export interface LeadershipItem {
  org: string;
  role: string;
  period: string;
  bullets: string[];
  tags: string[];
  url: string;
  /** Link text shown under the org name; also auto-linked wherever it appears in a bullet. */
  linkLabel: string;
  /** Anchor id for the About-page row (e.g. /about#misa). */
  anchor: string;
  /** Project write-up for this role, linked from the About page. */
  project?: { id: string; title: string };
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface NavLink {
  label: string;
  href: string;
}
