export type SocialLinks = {
  linkedin?: string;
  twitter?: string;
  dribbble?: string;
  github?: string;
  webflow?: string;
};

export type SiteConfig = {
  name: string;
  /** Compact name used in the sticky header */
  shortName?: string;
  title: string;
  email: string;
  url: string;
  /** Short line for SEO / meta description */
  intro: string;
  /** Portrait used in site metadata */
  avatar: ImageRef;
  social: SocialLinks;
  resume: {
    href: string;
    label: string;
    /** Suggested filename when the browser downloads the PDF */
    downloadFileName?: string;
    /** When false, show email CTA instead of a broken PDF link */
    available?: boolean;
  };
};

export type ImageRef = {
  src: string;
  alt: string;
  caption?: string;
  showBorder?: boolean;
  width?: number;
  height?: number;
};

export type CaseStudySectionKind =
  | "overview"
  | "problem"
  | "businessGoals"
  | "research"
  | "insights"
  | "personas"
  | "journey"
  | "painPoints"
  | "competitive"
  | "process"
  | "wireframes"
  | "iterations"
  | "decisions"
  | "finalUi"
  | "prototype"
  | "accessibility"
  | "handoff"
  | "outcome"
  | "metrics"
  | "lessons"
  | "nextSteps";

export type MetricItem = {
  label: string;
  value: string;
};

export type CaseStudySection = {
  id: string;
  kind: CaseStudySectionKind;
  title: string;
  content?: string;
  images?: ImageRef[];
  embedUrl?: string;
  metrics?: MetricItem[];
  enabled?: boolean;
};

export type Project = {
  slug: string;
  title: string;
  role: string;
  impact: string;
  cover: ImageRef;
  coverUnoptimized?: boolean;
  timeline?: string;
  featured: boolean;
  order: number;
  /** How case study media fills its frame. Default: contain */
  mediaFit?: "cover" | "contain";
  sections: CaseStudySection[];
  /** Live product site. Omit to hide the case study website CTA. */
  website?: string;
  /** Button label for the website CTA. Default: Visit website */
  websiteLabel?: string;
  /** Optional note shown under the cover image */
  disclaimer?: string;
  seo?: {
    title?: string;
    description?: string;
  };
};
