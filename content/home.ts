import type { ImageRef } from "./types";

export type AboutFact = {
  label: string;
  body: string;
};

export type HighlightedWorkItem = {
  slug: string;
  title: string;
  role: string;
  thumb: ImageRef;
  thumbBackground?: string;
  thumbUnoptimized?: boolean;
};

export type SideProject = {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  /** Primary destination when the project row is clicked */
  href?: string;
  /** Optional separate destination for the CTA label (e.g. App Store) */
  ctaHref?: string;
  icon: ImageRef;
};

export type WritingItem = {
  id: string;
  title: string;
  date: string;
  href?: string;
};

export type CareerEvent = {
  id: string;
  company: string;
  role: string;
  period: string;
  logo?: ImageRef;
};

export type CareerColumn = {
  id: string;
  /** Most recent year this role covers (left on the rail) */
  startYear: string;
  /** Oldest year this role covers (right on the rail) */
  endYear: string;
  events: CareerEvent[];
};

export type PlaygroundItem = {
  id: string;
  alt: string;
  image: ImageRef;
  href?: string;
  background?: string;
  /** Image is a finished thumbnail (own background) and should fill the frame */
  fill?: boolean;
};

export const homeAbout = {
  headline:
    "Hey, I'm a Product Designer. Previously at Yorkshire Building Society, Dash Finance, Xend Finance, Youverify and GreatBrands",
  body: "Curiosity led me to design. It still leads the way. I like to spend time understanding a problem, then explore different ways to solve it.",
  portrait: {
    src: "/images/home/profile.webp",
    alt: "Portrait of Hammed Shotola",
    width: 1024,
    height: 1024,
  } satisfies ImageRef,
  facts: [
    {
      label: "My Philosophy",
      body: "I believe good design is about making the complex feel simple without compromising on the details that make an experience meaningful.\nI value clarity over complexity. Every element should have a reason to exist, and every interaction should contribute to a better experience.",
    },
    {
      label: "Focus",
      body: "End-to-end Design, Product Thinking, User Research, Interaction design, post-development evaluation",
    },
    {
      label: "Stack",
      body: "Figma, Cursor, Claude Code, Codex, FigJam, Miro, GitHub, Protopie, Rive, Adobe",
    },
  ] satisfies AboutFact[],
};

export const highlightedWork: HighlightedWorkItem[] = [
  {
    slug: "dash",
    title: "Dash Finance",
    role: "Research | Product Design",
    thumbBackground: "#F69E9F",
    thumbUnoptimized: true,
    thumb: {
      src: "/images/home/work/dash-frame-14.webp",
      alt: "Two Dash Finance screens showing the send-money flow and the home balance",
      width: 1668,
      height: 883,
    },
  },
  {
    slug: "xend-finance",
    title: "Xend Finance",
    role: "Product Design",
    thumbBackground: "#7890F8",
    thumbUnoptimized: true,
    thumb: {
      src: "/images/home/work/xend-frame-54.webp",
      alt: "Two Xend Finance app screens showing the home balance and send-money flow",
      width: 1668,
      height: 883,
    },
  },
  {
    slug: "iris",
    title: "Iris",
    role: "UX Design, UI Design",
    thumbBackground: "#D3C2E5",
    thumbUnoptimized: true,
    thumb: {
      src: "/images/home/work/iris-frame-55.webp",
      alt: "IRIS customer support chat interface shown on a desktop monitor",
      width: 1668,
      height: 883,
    },
  },
  {
    slug: "oda-merchant",
    title: "ODA",
    role: "UI/UX Design, End-to-end Design",
    thumbBackground: "#E6FFE3",
    thumbUnoptimized: true,
    thumb: {
      src: "/images/home/work/oda-frame-56.webp",
      alt: "ODA merchant app home and product list screens on two phones",
      width: 1668,
      height: 883,
    },
  },
];

export const sideProjects: SideProject[] = [
  {
    id: "islam-app",
    title: "The Islam App",
    description: "App that shows prayer direction and prayer times in real time",
    ctaLabel: "Download App",
    href: "https://theislamapp.hammedshotola.com/",
    ctaHref: "https://apps.apple.com/us/app/the-islam-app/id6803569790",
    icon: {
      src: "/images/home/side-projects/islam.png",
      alt: "",
      width: 72,
      height: 72,
    },
  },
  {
    id: "wallpaper-studio",
    title: "Wallpaper Studio",
    description: "Create custom wallpapers to make your screens your own.",
    ctaLabel: "Explore Project",
    href: "https://wallpaper.hammedshotola.com/",
    icon: {
      src: "/images/home/side-projects/wallpaper-studio.svg",
      alt: "",
      width: 64,
      height: 64,
    },
  },
  {
    id: "reclip",
    title: "Reclip",
    description: "Never lose everything you copy, Copy and paste anywhere",
    ctaLabel: "Download on Mac",
    href: "https://reclip.hammedshotola.com",
    icon: {
      src: "/images/home/side-projects/clipstack.png",
      alt: "",
      width: 72,
      height: 72,
    },
  },
  {
    id: "figma-plugins",
    title: "Figma Plugins",
    description: "Plugins to speed up your design process",
    ctaLabel: "Go to Figma community",
    href: "https://www.figma.com/@shotola",
    icon: {
      src: "/images/home/side-projects/figma-plugins.png",
      alt: "",
      width: 72,
      height: 72,
    },
  },
];

export const writings: WritingItem[] = [
  {
    id: "live-now",
    title: "Live now not later",
    date: "Jan 22, 2026",
    href: "https://substack.com/home/post/p-185458192",
  },
  {
    id: "friction-to-flow",
    title: "Friction to Flow: A case of Peacock TV",
    date: "Jan 10, 2025",
    href: "https://medium.com/@shotolahammed01/friction-to-flow-a-case-of-peacock-tv-f9f8ea2c484b",
  },
  {
    id: "travel-link",
    title: "Travel Link: Airline booking website",
    date: "Mar 28, 2020",
    href: "https://medium.com/ux-planet/ui-ux-case-study-designing-a-gift-curating-app-61a4251ef8fe",
  },
  {
    id: "amadeus",
    title: "How to book a flight using Amadeus and such services",
    date: "Oct 11, 2017",
    href: "https://medium.com/@shotolahammed01/how-to-book-a-flight-using-amadeus-and-such-services-4f2c99d8ba8c",
  },
];

export const careerYears = [
  "2026",
  "2025",
  "2024",
  "2023",
  "2022",
  "2021",
  "2020",
  "2019",
] as const;

export const careerColumns: CareerColumn[] = [
  {
    id: "yorkshire",
    startYear: "2026",
    endYear: "2025",
    events: [
      {
        id: "yorkshire",
        company: "Yorkshire Building Society",
        role: "UX Designer",
        period: "2025 - 2026",
        logo: {
          src: "/images/home/career/yorkshire.png",
          alt: "",
          width: 439,
          height: 439,
        },
      },
    ],
  },
  {
    id: "freelance",
    startYear: "2025",
    endYear: "2023",
    events: [
      {
        id: "freelance",
        company: "Freelance",
        role: "Product Designer",
        period: "2023 - 2025",
      },
    ],
  },
  {
    id: "dash",
    startYear: "2023",
    endYear: "2022",
    events: [
      {
        id: "dash",
        company: "Dash Finance",
        role: "Product Designer",
        period: "2022 - 2023",
        logo: {
          src: "/images/home/career/dash.png",
          alt: "",
          width: 36,
          height: 36,
        },
      },
    ],
  },
  {
    id: "xend-youverify",
    startYear: "2022",
    endYear: "2021",
    events: [
      {
        id: "xend",
        company: "Xend Finance",
        role: "Product Designer",
        period: "2021 - 2022",
        logo: {
          src: "/images/home/career/xend.png",
          alt: "",
          width: 36,
          height: 36,
        },
      },
      {
        id: "youverify",
        company: "Youverify",
        role: "Product Designer",
        period: "2021",
        logo: {
          src: "/images/home/career/youverify-logo.png",
          alt: "",
          width: 36,
          height: 36,
        },
      },
    ],
  },
  {
    id: "greatbrands",
    startYear: "2021",
    endYear: "2019",
    events: [
      {
        id: "greatbrands",
        company: "Great brands (BA Distribution)",
        role: "UI/UX Designer",
        period: "2019 - 2021",
        logo: {
          src: "/images/home/career/greatbrands-logo.png",
          alt: "",
          width: 36,
          height: 36,
        },
      },
    ],
  },
];

export const playgroundItems: PlaygroundItem[] = [
  {
    id: "first-frame",
    alt: "Playground mobile UI experiment",
    fill: true,
    image: {
      src: "/images/home/playground/first-frame.png",
      alt: "Playground mobile UI experiment",
      width: 147,
      height: 122,
    },
  },
  {
    id: "second-frame",
    alt: "Qibla app playground screen",
    fill: true,
    image: {
      src: "/images/home/playground/second-frame.png",
      alt: "Qibla app playground screen",
      width: 147,
      height: 122,
    },
  },
  {
    id: "third-frame",
    alt: "Design mockup playground screen",
    fill: true,
    image: {
      src: "/images/home/playground/third-frame.png",
      alt: "Design mockup playground screen",
      width: 147,
      height: 122,
    },
  },
  {
    id: "fourth-frame",
    alt: "Web dashboard on a laptop mockup",
    fill: true,
    image: {
      src: "/images/home/playground/fourth-frame.png",
      alt: "Web dashboard on a laptop mockup",
      width: 147,
      height: 122,
    },
  },
];
