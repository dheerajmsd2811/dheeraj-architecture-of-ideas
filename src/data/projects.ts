export type ProjectCategoryFilter =
  | "All"
  | "Shopify"
  | "Development"
  | "UI/UX & Dev"
  | "Design";

export interface ProjectItem {
  id: string;
  index: string;
  featured: boolean;
  archetype: "retail" | "creative" | "enterprise" | "editorial" | "industrial" | "healthcare";
  title: string;
  shortCategory: Exclude<ProjectCategoryFilter, "All">;
  category: string;
  region: "UAE" | "India" | "Australia";
  domain: string;
  kicker: string;
  image: string | null;
  summary: string;
  description: string;
  contribution: string;
  tags: string[];
  liveUrl: string;
  systemNodes: string[];
}

export const PROJECT_FILTERS: ProjectCategoryFilter[] = [
  "All",
  "Shopify",
  "Development",
  "UI/UX & Dev",
  "Design",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "oud-alfaisal",
    index: "01",
    featured: true,
    archetype: "retail",
    title: "Oud Alfaisal",
    shortCategory: "Shopify",
    category: "Shopify Development",
    region: "UAE",
    domain: "oudalfaisalll.com",
    kicker: "Oud & Fragrance E-commerce",
    image: "/images/projects/oud-alfaisal.png",
    summary:
      "Bilingual Shopify storefront for an oud and fragrance house, with multi-currency checkout and a rich product catalogue.",
    description:
      "Built the Oud Alfaisal Shopify store with English and Arabic versions, AED, QAR, SAR and USD pricing, and clearly organised collections for oud, perfumes, bakhoor, home fragrances, and gifting.",
    contribution:
      "Custom Shopify storefront engineering, bilingual EN/AR switching, multi-currency configuration, and collection hierarchy.",
    tags: ["Shopify", "E-commerce", "Multi-Language"],
    liveUrl: "https://oudalfaisalll.com/",
    systemNodes: ["Shopify Storefront", "EN / AR Localization", "Multi-Currency (AED/QAR/SAR/USD)"],
  },
  {
    id: "house-of-favola",
    index: "02",
    featured: true,
    archetype: "creative",
    title: "House of Favola",
    shortCategory: "Shopify",
    category: "Shopify Development",
    region: "UAE",
    domain: "houseofavola.com",
    kicker: "Perfumery & Brand Storytelling",
    image: "/images/projects/house-of-favola.png",
    summary:
      "Story-led Shopify experience for a perfume house, pairing editorial brand pages with a smooth shopping flow.",
    description:
      "Developed the House of Favola Shopify site around its brand narrative, with dedicated pages for the perfumery, discovery sets, and upcoming collections alongside a streamlined cart experience.",
    contribution:
      "Editorial brand page development, discovery set merchandising layout, and streamlined Shopify cart flow.",
    tags: ["Shopify", "E-commerce", "Brand Storytelling"],
    liveUrl: "https://houseofavola.com/",
    systemNodes: ["Shopify Theme", "Editorial Narrative", "Streamlined Cart Flow"],
  },
  {
    id: "fifth-designs",
    index: "03",
    featured: true,
    archetype: "enterprise",
    title: "Fifth Designs",
    shortCategory: "Development",
    category: "Website Design & Development",
    region: "UAE",
    domain: "fifthdesigns.com/ae",
    kicker: "Creative & Technology Agency",
    image: "/images/projects/fifth-designs.png",
    summary:
      "Agency website for Fifth Designs' UAE presence, presenting services, featured case studies, and client enquiry paths.",
    description:
      "Worked on the Fifth Designs UAE website, structuring its services, portfolio case studies, and contact flow into a clear, responsive experience for prospective clients.",
    contribution:
      "Responsive web engineering, service architecture, case study presentation, and client inquiry flow.",
    tags: ["Web Development", "Agency", "Responsive"],
    liveUrl: "https://fifthdesigns.com/ae/",
    systemNodes: ["Responsive Grid", "Case Study Architecture", "Enquiry Conversion Path"],
  },
  {
    id: "sbl-corp",
    index: "04",
    featured: true,
    archetype: "enterprise",
    title: "SBL Corp",
    shortCategory: "UI/UX & Dev",
    category: "UI UX Design & Website Development",
    region: "India",
    domain: "sblcorp.com",
    kicker: "Enterprise Digital Presence",
    image: "/images/projects/sbl-corp.png",
    summary:
      "End-to-end UI/UX architecture and corporate website built for clarity, enterprise credibility, and cross-device reach.",
    description:
      "Designed the complete visual structure and production website for SBL Corp, balancing clear corporate storytelling with an intuitive navigation flow across service divisions and inquiry touchpoints.",
    contribution:
      "Full UI/UX architecture, visual hierarchy system, and production front-end implementation.",
    tags: ["UI/UX Design", "Website Development", "Responsive"],
    liveUrl: "https://sblcorp.com/",
    systemNodes: ["UI/UX Architecture", "Corporate Navigation", "Cross-Device Production"],
  },
  {
    id: "the-estates",
    index: "05",
    featured: false,
    archetype: "editorial",
    title: "The Estates",
    shortCategory: "Development",
    category: "Website Development",
    region: "India",
    domain: "theestates.in",
    kicker: "Luxury Real Estate Showcase",
    image: "/images/projects/the-estates.png",
    summary:
      "Custom real estate website crafted for architectural property presentation and qualified buyer inquiries.",
    description:
      "Created a structured, visually driven web experience for The Estates highlighting property listings, architectural atmosphere, and direct consultation forms.",
    contribution:
      "WordPress and Elementor custom build tailored for property showcases and consultation inquiries.",
    tags: ["WordPress", "Elementor", "Web Design"],
    liveUrl: "https://theestates.in/",
    systemNodes: ["WordPress CMS", "Elementor Layout", "Lead Consultation Forms"],
  },
  {
    id: "maharshi",
    index: "06",
    featured: false,
    archetype: "industrial",
    title: "Maharshi",
    shortCategory: "Development",
    category: "Website Development",
    region: "India",
    domain: "maharshi.com",
    kicker: "Industrial Systems & Brand",
    image: "/images/projects/maharshi.png",
    summary:
      "Responsive corporate platform structured for industrial product discovery and consistent global brand presentation.",
    description:
      "Developed and launched the Maharshi corporate web presence with clear information architecture, clean typography, and reliable mobile performance.",
    contribution:
      "Corporate information architecture, HTML/CSS front-end engineering, and responsive QA.",
    tags: ["Website Development", "HTML / CSS", "Responsive"],
    liveUrl: "https://maharshi.com/",
    systemNodes: ["Information Architecture", "HTML / CSS System", "Mobile Reliability"],
  },
  {
    id: "firststage",
    index: "07",
    featured: false,
    archetype: "creative",
    title: "Firststage",
    shortCategory: "UI/UX & Dev",
    category: "UI UX Design & Website Development",
    region: "India",
    domain: "firststage.in",
    kicker: "Modern Brand & Web Build",
    image: "/images/projects/firststage.png",
    summary:
      "Modern UI/UX design and full website build giving Firststage an expressive, conversion-ready digital presence.",
    description:
      "Combined UX planning and front-end engineering to deliver an engaging, responsive web experience tailored to Firststage's audience.",
    contribution:
      "UX planning, interface design, and JavaScript interactive front-end build.",
    tags: ["UI/UX Design", "Web Development", "JavaScript"],
    liveUrl: "https://firststage.in/",
    systemNodes: ["UX Planning", "Interactive JS", "Conversion-Ready Build"],
  },
  {
    id: "rs-dental-group",
    index: "08",
    featured: false,
    archetype: "healthcare",
    title: "RS Dental Group",
    shortCategory: "Development",
    category: "Website Development",
    region: "Australia",
    domain: "rsdentalgroup.com.au",
    kicker: "Clinical & Patient Care",
    image: "/images/projects/rs-dental-group.png",
    summary:
      "Patient-centered website for RS Dental Group in Australia with clear service and booking pathways.",
    description:
      "Designed a welcoming, accessible dental practice website making treatments, clinic details, and appointment inquiries effortless for patients.",
    contribution:
      "WordPress clinical practice build focused on treatment clarity and effortless patient appointment pathways.",
    tags: ["WordPress", "Healthcare", "Web Design"],
    liveUrl: "https://rsdentalgroup.com.au/",
    systemNodes: ["WordPress Build", "Patient Pathways", "Accessible Healthcare UI"],
  },
  {
    id: "rolys-mobiles",
    index: "09",
    featured: false,
    archetype: "retail",
    title: "Roly's Mobiles",
    shortCategory: "Development",
    category: "Website Development",
    region: "Australia",
    domain: "rolysmobiles.com.au",
    kicker: "Retail & Device Service",
    image: "/images/projects/rolys-mobiles.png",
    summary:
      "Conversion-oriented retail & mobile service website built for quick local browsing.",
    description:
      "Crafted a sharp, easy-to-navigate retail website highlighting devices, repair offerings, and store contact details.",
    contribution:
      "WordPress & Elementor retail showcase structured for local device and repair discovery.",
    tags: ["WordPress", "Retail", "Elementor"],
    liveUrl: "https://rolysmobiles.com.au/",
    systemNodes: ["WordPress + Elementor", "Service Catalogue", "Local Retail UX"],
  },
  {
    id: "1-heart-care",
    index: "10",
    featured: false,
    archetype: "healthcare",
    title: "1 Heart Care Services",
    shortCategory: "Development",
    category: "Website Development",
    region: "Australia",
    domain: "1heartcare.com.au",
    kicker: "Disability & Community Care",
    image: null,
    summary:
      "Compassionate care services website focused on trust, readability, and accessible contact.",
    description:
      "Structured a warm, readable website helping families and clients explore support services and reach care coordinators.",
    contribution:
      "WordPress care platform structured around high readability, trust, and accessible coordinator contact.",
    tags: ["WordPress", "Accessibility", "Web Design"],
    liveUrl: "https://1heartcare.com.au/",
    systemNodes: ["WordPress CMS", "Accessibility Focus", "Community Care Architecture"],
  },
  {
    id: "beginnings-early-learners",
    index: "11",
    featured: false,
    archetype: "editorial",
    title: "Beginnings Early Learners",
    shortCategory: "Design",
    category: "Website Design",
    region: "Australia",
    domain: "beginningsearlylearners.com.au",
    kicker: "Early Childhood Education",
    image: "/images/projects/beginnings-early-learners.png",
    summary:
      "Warm, parent-friendly website design showcasing early learning programs and enrollment tours.",
    description:
      "Created an inviting layout highlighting curriculum, learning spaces, and straightforward enrollment inquiries for parents.",
    contribution:
      "Responsive UI/UX web design centered on curriculum clarity and parent tour inquiries.",
    tags: ["Website Design", "UI/UX", "Responsive"],
    liveUrl: "https://beginningsearlylearners.com.au/",
    systemNodes: ["UI/UX Design", "Program Showcase", "Responsive Ergonomics"],
  },
  {
    id: "complete-care-support",
    index: "12",
    featured: false,
    archetype: "industrial",
    title: "Complete Care Support Services",
    shortCategory: "Development",
    category: "Website Development",
    region: "Australia",
    domain: "completecaresupportservices.au",
    kicker: "Support Services Platform",
    image: "/images/projects/complete-care.png",
    summary:
      "Dedicated support services web platform built for clarity, accessibility, and fast mobile navigation.",
    description:
      "Developed a clean, responsive service website enabling visitors to review support options and contact the team smoothly.",
    contribution:
      "Responsive service platform engineering prioritizing mobile navigation and accessible inquiry flows.",
    tags: ["Website Development", "Responsive", "Accessibility"],
    liveUrl: "https://completecaresupportservices.au/",
    systemNodes: ["Responsive Platform", "Accessibility", "Fast Mobile Navigation"],
  },
];
