// Shapes of the content files under /content. Claude generates files in these shapes.

export type Link = { label: string; href: string };
export type Image = { src: string; alt: string };
/** A content photo. `illustrative: true` adds an "Illustrative" badge (use on stock photos a visitor could mistake for a real client or team member). */
export type Photo = Image & { focus?: string; tint?: boolean; illustrative?: boolean };

/** A link in a dropdown, with an optional one-line description. */
export type MenuLink = Link & { description?: string };

/** A top-level nav item: a plain link, or a dropdown made of labelled groups. */
export type NavItem = Link & {
  menu?: { heading: string; items: MenuLink[] }[];
  /** Text of the dropdown's link to the item's own page, e.g. "See all services". */
  menuAllLabel?: string;
};

export type SiteConfig = {
  key: string;
  name: string;
  domains: string[];
  baseUrl: string;
  description: string;
  logo: { src: string; onDark?: string; alt: string; width: number; height: number } | null;
  nav: NavItem[];
  cta: Link;
  footer: { tagline: string; groups: { heading: string; links: Link[] }[]; locations: string };
  calendlyUrl: string;
  /** Never rendered into pages; served only by the reveal-phone endpoint on a visitor's click. */
  phone?: string;
};

export type HeroBlock = {
  type: "hero";
  eyebrow?: string;
  heading: string;
  lead?: string;
  cta?: Link;
  secondary?: Link;
  /** `focus` is a CSS object-position (for example "50% 80%") that picks which part of a wide photo stays in frame.
   *  `tint: false` keeps the photo's own colours instead of the warm Ember sepia (for example a photo with the logo in it). */
  image?: Image & { focus?: string; tint?: boolean; dim?: boolean };
  /** `dim: true` (background layout only) darkens a bright photo and strengthens the scrim so the text stays readable. */
  /** "below" (default): photo band under the text. "background": photo fills the hero behind the text. */
  imageLayout?: "below" | "background";
};

export type SymptomsBlock = {
  type: "symptoms";
  id?: string;
  eyebrow?: string;
  heading: string;
  intro?: string;
  items: string[];
  link?: Link;
  /** Optional picture shown under the heading. Stock photos carry a caption such as "Illustrative". */
  image?: Image & { caption?: string };
};

export type StepsBlock = {
  type: "steps";
  id?: string;
  eyebrow?: string;
  heading: string;
  intro?: string;
  /** Each step may carry a 16:9 picture above its number. */
  items: { title: string; body: string; href?: string; image?: Photo }[];
  /** Optional diagram shown beside the heading (desktop) or under it (mobile). */
  image?: Image & { width: number; height: number };
};

export type CardGridBlock = {
  type: "cardGrid";
  eyebrow?: string;
  heading: string;
  /** Fixed column count on wide screens; pick one the item count divides evenly. Default: as many as fit. */
  columns?: 2 | 3 | 4;
  intro?: string;
  link?: Link;
  /** Optional `image` adds a 16:9 thumbnail at the top of the card (shown above the tag). `tint: false` keeps the photo's own colours. */
  items: { tag?: string; title: string; body: string; href?: string; image?: Photo }[];
};

export type ProofBlock = {
  type: "proof";
  placeholder?: boolean;
  eyebrow?: string;
  metric: string;
  label: string;
  quote?: string;
  href?: string;
};

export type EngagementBlock = { type: "engagement"; heading: string; items: { label: string; value: string }[] };

export type FaqBlock = { type: "faq"; heading: string; items: { q: string; a: string }[] };

export type LogosBlock = { type: "logos"; heading: string; items: string[] };

export type CtaBandBlock = {
  type: "ctaBand";
  eyebrow?: string;
  heading: string;
  cta: Link;
  /** Optional illustration shown beside the text (desktop) or under it (mobile). */
  image?: Image & { width: number; height: number };
  /** Optional faint photo behind the band, shown as a dim texture (the text stays dark on amber). */
  background?: { src: string; focus?: string };
};

export type LeadFormBlock = {
  type: "leadForm";
  formId: string;
  heading: string;
  intro?: string;
  submitLabel?: string;
  successMessage?: string;
};

export type PeopleBlock = {
  type: "people";
  eyebrow?: string;
  heading: string;
  intro?: string;
  items: { name: string; title: string; bio: string; image?: string; linkedin?: string }[];
};

/** Office addresses, with optional click-to-reveal phone and booking button. */
export type OfficesBlock = {
  type: "offices";
  eyebrow?: string;
  heading: string;
  items: { name: string; entity: string; lines: string[]; image?: Photo; imageSlot?: string }[];
  /** Show a "Show phone number" button; the number itself comes from the site config on click. */
  revealPhone?: boolean;
  booking?: Link;
};

/** Long-form text from a Markdown file under content/<site>/ (e.g. legal/privacy.md). */
export type ProseBlock = {
  type: "prose";
  file: string;
  /** Filled in by the page loader from `file`; not written in content files. */
  html?: string;
};

/** A case-study narrative: labelled sections (The task, What we found, ...) with bullet points. */
export type StoryBlock = {
  type: "story";
  sections: { label: string; points: string[] }[];
  /** Link to a downloadable original, e.g. the one-page PDF. */
  download?: Link;
  /** Architecture or flow diagram shown in the section named by `after` (default "What we built").
   *  Without `src` a dashed slot is shown in development only; nothing shows in production. */
  diagram?: { src?: string; alt: string; caption?: string; after?: string; slot?: string };
};

/** A full-width picture between sections. */
export type ImageBandBlock = {
  type: "imageBand";
  image: Photo & { caption?: string };
};

/** Skeleton marker: the sections a page will have, shown as a dashed box until the copy is written. */
export type OutlineBlock = {
  type: "outline";
  heading?: string;
  items: string[];
};

export type Block =
  | PeopleBlock
  | OfficesBlock
  | ProseBlock
  | StoryBlock
  | OutlineBlock
  | HeroBlock
  | SymptomsBlock
  | StepsBlock
  | CardGridBlock
  | ProofBlock
  | EngagementBlock
  | FaqBlock
  | LogosBlock
  | CtaBandBlock
  | ImageBandBlock
  | LeadFormBlock;

export type Page = {
  status: "draft" | "published";
  title: string;
  description: string;
  /** Light reading mode (D5): case studies, long-form pages. */
  reading?: boolean;
  /** 1200 × 630 share-preview image (path under /images). Defaults to the hero photo, then the site default. */
  ogImage?: string;
  blocks: Block[];
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  author: string;
  date: string;
  image?: string;
  status: "draft" | "published";
  originalUrl?: string;
  body: string; // Markdown
};
