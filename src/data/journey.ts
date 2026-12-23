export interface ExperienceItem {
  id: string;
  stageCode: string;
  pipelinePhase: string;
  period: string;
  role: string;
  company: string;
  details: string;
  focusAreas: string[];
}

export interface EducationItem {
  id: string;
  code: string;
  qualification: string;
  institution: string;
  period: string;
  details: string;
  pillars: string[];
}

export interface TestimonialItem {
  id: string;
  index: string;
  author: string;
  role: string;
  company: string;
  nodeCode: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  category: "General" | "WordPress & CMS" | "Shopify" | "Design & Process";
  question: string;
  answer: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "brandshark",
    stageCode: "STAGE 01",
    pipelinePhase: "Foundation & Responsive Craft",
    period: "2021 – 2022",
    role: "Web Developer",
    company: "Brandshark",
    details:
      "Delivered front-end web interfaces, UI/UX enhancements, and responsive layouts across client projects.",
    focusAreas: ["Front-End Interfaces", "UI/UX Enhancements", "Responsive Layouts"],
  },
  {
    id: "buzzzcraft",
    stageCode: "STAGE 02",
    pipelinePhase: "Brand Platforms & Visual Systems",
    period: "2022 – 2023",
    role: "Web Developer",
    company: "Buzzzcraft",
    details:
      "Designed and developed user-friendly, visually engaging brand platforms aligned with client business goals.",
    focusAreas: ["Brand Platforms", "UI Alignment", "End-to-End Web Delivery"],
  },
  {
    id: "shopamarketing",
    stageCode: "STAGE 03",
    pipelinePhase: "CMS Architecture & Conversion",
    period: "2023 – 2025",
    role: "WordPress Developer",
    company: "Shopamarketing",
    details:
      "Built and maintained conversion-focused WordPress websites, custom Elementor layouts, and responsive client experiences.",
    focusAreas: ["WordPress Systems", "Custom Elementor", "Conversion Architecture"],
  },
  {
    id: "bova-technologies",
    stageCode: "STAGE 04",
    pipelinePhase: "Product Engineering & Performance",
    period: "2026 – Present",
    role: "Web Developer",
    company: "Bova Technologies (KlipIt)",
    details:
      "Building and shipping web experiences for KlipIt, with a focus on clean, responsive interfaces and reliable performance.",
    focusAreas: ["Product Interfaces", "Responsive Precision", "Production Performance"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "bsc-ux-design-dev",
    code: "REC-EDU-01",
    qualification: "Bachelor of Science (BSc UX Design & Development)",
    institution: "University Education",
    period: "Degree",
    details:
      "Formal foundation in user experience design, visual systems, interface prototyping, and web engineering.",
    pillars: [
      "User Experience Design",
      "Visual Systems",
      "Interface Prototyping",
      "Web Engineering",
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "chaital-shah",
    index: "01",
    author: "Chaital Shah",
    role: "CEO",
    company: "Buzzzcraft",
    nodeCode: "NODE // BUZZZCRAFT",
    quote:
      "Working with Dheeraj was a game-changer for our online presence. His expertise and creativity transformed our website into a user-friendly, visually stunning platform that perfectly aligns with our brand. Exceptional work and timely delivery.",
  },
  {
    id: "ashok-s",
    index: "02",
    author: "Ashok S",
    role: "WordPress Designer",
    company: "Shopamarketing",
    nodeCode: "NODE // SHOPAMARKETING",
    quote:
      "Working alongside Dheeraj has been an absolute pleasure. His dedication and work ethic are truly commendable. Not only is Dheeraj a hard worker, but his creativity shines through in every task he undertakes—swiftly grasping new concepts and elevating our collective work.",
  },
  {
    id: "bhargav",
    index: "03",
    author: "Bhargav",
    role: "Designer",
    company: "ABC Tech Solutions",
    nodeCode: "NODE // ABC TECH SOLUTIONS",
    quote:
      "Dheeraj surpassed our expectations in web development. His attention to detail, problem-solving skills, and commitment to excellence resulted in a sleek, responsive website that truly represents the quality of our products.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "freelance-availability",
    category: "General",
    question: "Are you available for freelance web development?",
    answer:
      "Yes. I take on freelance web development, Shopify and UI/UX projects. Send your requirements through the contact form, by email or by phone.",
  },
  {
    id: "remote-locations",
    category: "General",
    question: "Do you only work with businesses in Bangalore?",
    answer:
      "No. I am based in Bengaluru and have built websites for clients in India, Australia and the UAE, working remotely.",
  },
  {
    id: "platforms-used",
    category: "General",
    question: "Which platforms do you build websites on?",
    answer:
      "Shopify for online stores, WordPress (including Elementor) for content-managed sites, and HTML, CSS and JavaScript for custom builds.",
  },
  {
    id: "maintain-existing",
    category: "WordPress & CMS",
    question: "Can you maintain or fix an existing website?",
    answer:
      "Yes. I handle content updates, plugin maintenance, backups, security and speed checks, including on sites I did not build.",
  },
  {
    id: "wordpress-editing",
    category: "WordPress & CMS",
    question: "Will I be able to edit my own pages?",
    answer:
      "Yes. I build the site so common changes such as text, images and new pages are simple, and I walk you through it at handover.",
  },
  {
    id: "shopify-bilingual",
    category: "Shopify",
    question: "Do you support Arabic and multiple currencies?",
    answer:
      "Yes. I have worked on a Shopify store with English and Arabic versions and pricing in several currencies.",
  },
  {
    id: "shopify-custom-theme",
    category: "Shopify",
    question: "Can you build a Shopify theme from my design?",
    answer:
      "Yes. I can turn an approved design into a custom Shopify theme and replicate each page as designed.",
  },
  {
    id: "ui-ux-prototype",
    category: "Design & Process",
    question: "Will I get a prototype before development starts?",
    answer:
      "Yes. I can provide wireframes and a clickable prototype so you can review the experience before anything is built.",
  },
];
