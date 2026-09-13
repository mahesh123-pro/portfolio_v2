// The single ordered registry of home-page sections.
//
// This replaces three things that used to be maintained by hand and could drift
// apart silently: the "01".."12" numerals hard-coded as literals inside each
// section component, the `navLinks` array, and the order the scroll-spy walks.
// Both app/page.tsx and app/side-hustles/page.tsx carried comments warning that
// reordering sections desyncs the numbering — deriving all three from one array
// removes the footgun rather than documenting it.
//
// To reorder the page: move an entry here and move the component in
// app/page.tsx to match. Numerals and nav follow automatically.
//
// Every id here MUST be the id actually rendered on the <section>. Two of them
// were not — "capabilities" and "achievements", against DOM ids of "services"
// and "github" — which meant the scroll-spy observed two elements that did not
// exist and the nav indicator stuck on the previous section for the length of
// both. They are named for the DOM now, since the command palette links to
// #services and #github and renaming those would break saved URLs.

export type SectionId =
  | "home"
  | "about"
  | "services"
  | "projects"
  | "experience"
  | "skills"
  | "side-hustles"
  | "github"
  | "learning"
  | "testimonials"
  | "faq"
  | "contact";

type SectionDef = {
  id: SectionId;
  /** Nav label. Omitted when the section is reachable but not in the nav. */
  nav?: string;
  /** Sections above the numbered run (the hero) carry no index mark. */
  numbered?: boolean;
};

const DEFS: SectionDef[] = [
  { id: "home", nav: "Home" },
  { id: "about", nav: "About", numbered: true },
  { id: "services", numbered: true },
  { id: "projects", nav: "Work", numbered: true },
  { id: "experience", nav: "Experience", numbered: true },
  { id: "skills", nav: "Skills", numbered: true },
  { id: "side-hustles", nav: "Side Hustles", numbered: true },
  { id: "github", numbered: true },
  { id: "learning", numbered: true },
  { id: "testimonials", numbered: true },
  { id: "faq", numbered: true },
  { id: "contact", nav: "Contact", numbered: true },
];

export type Section = SectionDef & {
  /** Zero-padded editorial numeral, or undefined for unnumbered sections. */
  index?: string;
};

let counter = 0;
export const SECTIONS: Section[] = DEFS.map((def) => ({
  ...def,
  index: def.numbered ? String(++counter).padStart(2, "0") : undefined,
}));

const BY_ID = new Map(SECTIONS.map((s) => [s.id, s]));

/** The editorial numeral for a section, e.g. "03". */
export function sectionIndex(id: SectionId): string | undefined {
  return BY_ID.get(id)?.index;
}

/**
 * Nav entries, in page order. Nav that disagrees with scroll order makes the
 * scroll-spy look like it is jumping around.
 */
export const navLinks = SECTIONS.filter((s) => s.nav).map((s) => ({
  id: s.id,
  label: s.nav as string,
  href: `#${s.id}`,
}));

/** Every section id in scroll order — what the scroll-spy observes. */
export const sectionIds = SECTIONS.map((s) => s.id);
