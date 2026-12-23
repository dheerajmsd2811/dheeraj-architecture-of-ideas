export const JOURNAL_CATEGORIES = [
  "Shopify & E-Commerce",
  "WordPress & CMS",
  "Frontend & Responsive",
  "UI/UX & SEO",
] as const;

export type JournalCategory = (typeof JOURNAL_CATEGORIES)[number];

export interface JournalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  codeBlock?: {
    language: string;
    filename: string;
    code: string;
  };
  callout?: {
    title: string;
    text: string;
  };
}

export interface JournalEntry {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: JournalCategory;
  tags: string[];
  publishedAt: string;
  readingTime: string;
  featured: boolean;
  /**
   * The existing portfolio at dheeraj-the-developer.vercel.app has 0 published
   * blog articles (/blog returns 404). Rather than fabricating fake published
   * posts, these records are explicitly marked as architectural specimens
   * demonstrating the live publishing system using verified engineering domains.
   */
  isSpecimenBlueprint: true;
  statusLabel: string;
  author: {
    name: string;
    role: string;
    location: string;
  };
  sections: JournalSection[];
}

export const PUBLISHED_ARTICLE_COUNT = 0;

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    slug: "bilingual-multi-currency-shopify-architecture",
    index: "DOC-01",
    title: "Bilingual EN/AR & Multi-Currency Shopify Architecture",
    subtitle:
      "Architectural specimen grounded in UAE fragrance storefront builds supporting English/Arabic switching and AED, QAR, SAR, and USD pricing.",
    excerpt:
      "How logical CSS properties, tabular numeral alignment, and collection hierarchy keep bilingual Shopify stores coherent across LTR and RTL reading modes.",
    category: "Shopify & E-Commerce",
    tags: ["Shopify", "Multi-Language", "RTL", "Multi-Currency", "CSS Logical Properties"],
    publishedAt: "2026-12-10",
    readingTime: "5 min read",
    featured: true,
    isSpecimenBlueprint: true,
    statusLabel: "Publishing Specimen · Grounded in Oud Alfaisal Build",
    author: {
      name: "Dheeraj Kumar",
      role: "Web Developer & UI/UX Designer",
      location: "Bengaluru, India",
    },
    sections: [
      {
        id: "logical-css-properties",
        heading: "1. Direction-Aware Layout with CSS Logical Properties",
        paragraphs: [
          "When a single Shopify storefront serves both English (LTR) and Arabic (RTL) audiences—as required for UAE fragrance houses like Oud Alfaisal—physical directional properties (margin-left, right, text-align: left) break alignment when the document direction flips.",
          "Replacing physical offsets with CSS logical properties ensures badges, drawers, breadcrumbs, and product card grids mirror naturally without duplicating stylesheet rules.",
        ],
        codeBlock: {
          language: "css",
          filename: "storefront-logical.css",
          code: `.collection-badge {
  inset-block-start: 0.75rem;
  inset-inline-start: 0.75rem;
  padding-inline: 0.75rem;
  border-inline-start: 2px solid #54D9E8;
}

.cart-drawer__close {
  margin-inline-start: auto;
}`,
        },
      },
      {
        id: "multi-currency-stability",
        heading: "2. Preventing Layout Shift Across AED, QAR, SAR, and USD",
        paragraphs: [
          "Switching between currencies alters character widths and decimal formatting. Locking price containers with tabular numerals and reserved inline bounds keeps product grids aligned during currency transitions.",
        ],
        callout: {
          title: "Architecture Principle",
          text: "Every structural token—spacing, alignment, and currency display—should adapt to locale rules without forcing custom per-language overrides.",
        },
      },
      {
        id: "collection-hierarchy",
        heading: "3. Structured Product & Collection Navigation",
        paragraphs: [
          "Separating core product families—oud, perfumes, bakhoor, home fragrances, and gifting—into clear navigation tiers lets shoppers locate gifts or signature scents in two clicks on mobile or desktop.",
        ],
      },
    ],
  },
  {
    slug: "maintainable-wordpress-elementor-handoff",
    index: "DOC-02",
    title: "Engineering Maintainable WordPress & Elementor Handovers",
    subtitle:
      "Architectural specimen documenting clean CMS structures, speed hygiene, and editorial safety for real estate, healthcare, and retail teams.",
    excerpt:
      "Designing WordPress and Elementor systems so non-technical teams can update pages safely while preserving typography, layout hierarchy, and speed.",
    category: "WordPress & CMS",
    tags: ["WordPress", "Elementor", "CMS Handover", "On-Page SEO", "Maintenance"],
    publishedAt: "2026-12-06",
    readingTime: "4 min read",
    featured: true,
    isSpecimenBlueprint: true,
    statusLabel: "Publishing Specimen · Grounded in CMS Builds",
    author: {
      name: "Dheeraj Kumar",
      role: "Web Developer & UI/UX Designer",
      location: "Bengaluru, India",
    },
    sections: [
      {
        id: "global-design-tokens",
        heading: "1. Locking Visual Hierarchy in Global Theme Tokens",
        paragraphs: [
          "Many CMS websites degrade over time because every page carries hardcoded font sizes and ad-hoc colors. Defining global typography scales, spacing rules, and semantic CSS variables keeps new pages visually consistent long after launch.",
        ],
        codeBlock: {
          language: "css",
          filename: "cms-design-tokens.css",
          code: `:root {
  --cms-surface: #080B12;
  --cms-ink: #F5F7FA;
  --cms-accent: #4285FF;
  --cms-measure: 68ch;
}

.entry-content > p {
  max-width: var(--cms-measure);
  line-height: 1.7;
}`,
        },
      },
      {
        id: "handover-and-maintenance",
        heading: "2. Clean Handover, Backups, and On-Page SEO",
        paragraphs: [
          "Across client builds for real estate (The Estates), healthcare (RS Dental Group, 1 Heart Care Services), and retail (Roly's Mobiles), an organized handover pairs intuitive editing fields with scheduled backups, plugin maintenance, and clean heading hierarchy.",
        ],
        callout: {
          title: "Operational Checklist",
          text: "Verify semantic H1-H3 hierarchy, compressed imagery, working enquiry forms, and active backup schedules prior to every client handover.",
        },
      },
    ],
  },
  {
    slug: "mobile-first-responsive-qa-and-semantic-seo",
    index: "DOC-03",
    title: "Mobile-First Responsive QA & Semantic Structured Data",
    subtitle:
      "Architectural specimen covering fluid typography, touch ergonomics, and JSON-LD schema hygiene across corporate and healthcare platforms.",
    excerpt:
      "How fluid CSS clamps, keyboard-accessible dialogs, and structured Person/WebSite/FAQPage schemas turn responsive craft into durable web engineering.",
    category: "Frontend & Responsive",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Accessibility", "SEO"],
    publishedAt: "2026-12-02",
    readingTime: "4 min read",
    featured: false,
    isSpecimenBlueprint: true,
    statusLabel: "Publishing Specimen · Grounded in Frontend Engineering",
    author: {
      name: "Dheeraj Kumar",
      role: "Web Developer & UI/UX Designer",
      location: "Bengaluru, India",
    },
    sections: [
      {
        id: "fluid-scales",
        heading: "1. Fluid Typography Without Breakpoint Cliffs",
        paragraphs: [
          "Designing mobile-first avoids cramped desktop-shrunk layouts. Using CSS clamp() expressions pairs readable small-screen sizing with confident desktop scale without abrupt jumps between breakpoints.",
        ],
        codeBlock: {
          language: "css",
          filename: "fluid-type.css",
          code: `.display-headline {
  font-size: clamp(2.15rem, 1.4rem + 3.2vw, 4.75rem);
  line-height: 1.05;
  letter-spacing: -0.025em;
}`,
        },
      },
      {
        id: "semantic-accessibility",
        heading: "2. Keyboard Ergonomics & Machine-Readable Structure",
        paragraphs: [
          "Accessible interactive controls, visible focus states, reduced-motion support, and valid JSON-LD metadata ensure both assistive technologies and search engines parse every page accurately.",
        ],
      },
    ],
  },
];
