export interface SkillModule {
  id: string;
  code: string;
  title: string;
  layer: string;
  summary: string;
  skills: string[];
  connectedTo: string[];
  relatedServices: string[];
  accent: string;
}

export interface DisciplineItem {
  index: string;
  title: string;
  summary: string;
  tools: string[];
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceItem {
  index: string;
  id: string;
  title: string;
  shortDesc: string;
  summary: string;
  subpageHeadline: string;
  subpageLead: string;
  approach: string[];
  deliverables: string[];
  included: string[];
  process: ServiceProcessStep[];
  faqs: ServiceFaq[];
}

export const DISCIPLINES: DisciplineItem[] = [
  {
    index: "01",
    title: "UI/UX & Visual Systems",
    summary: "Information architecture, wireframes, and visual hierarchy designed before code.",
    tools: ["UI/UX Design", "Adobe XD", "Adobe Photoshop", "Responsive Grids"],
  },
  {
    index: "02",
    title: "Shopify & CMS Development",
    summary:
      "Shopify storefronts, custom themes, and intuitive content editing so teams can run their own sites.",
    tools: ["Shopify", "WordPress", "On-Page SEO", "CMS Handoff"],
  },
  {
    index: "03",
    title: "Frontend Engineering",
    summary: "Semantic markup, fluid typography, interactive UI components, and cross-device QA.",
    tools: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
  },
];

export const SKILL_MODULES: SkillModule[] = [
  {
    id: "wordpress-cms",
    code: "MOD-01 // CMS CORE",
    title: "WordPress & CMS Development",
    layer: "Content Architecture",
    summary:
      "Tailored WordPress builds, custom Elementor layouts, theme customization, on-page SEO setup, and ongoing maintenance so teams can manage content confidently.",
    skills: [
      "WordPress",
      "Elementor",
      "Custom Theme Builds",
      "Theme Customization",
      "CMS Handover",
      "On-Page SEO",
      "Speed Optimization",
      "Website Management",
      "Security & Backups",
    ],
    connectedTo: ["frontend-engineering", "ui-ux-systems"],
    relatedServices: ["cms-development", "website-management"],
    accent: "#4285FF",
  },
  {
    id: "shopify-commerce",
    code: "MOD-02 // COMMERCE",
    title: "Shopify & E-Commerce",
    layer: "Storefront Systems",
    summary:
      "End-to-end Shopify storefronts and custom themes—from product & collection hierarchy to bilingual English/Arabic layouts and multi-currency pricing.",
    skills: [
      "Shopify",
      "Custom Theme Development",
      "Product & Collection Pages",
      "Multi-Language (EN / AR)",
      "Multi-Currency Pricing",
      "Store Setup & Launch",
      "E-Commerce UX",
    ],
    connectedTo: ["frontend-engineering", "ui-ux-systems"],
    relatedServices: ["shopify-development", "web-development"],
    accent: "#54D9E8",
  },
  {
    id: "frontend-engineering",
    code: "MOD-03 // INTERFACE",
    title: "Frontend Engineering",
    layer: "Execution Layer",
    summary:
      "Semantic HTML5, modern CSS3, JavaScript, and Bootstrap engineered for fluid typography, interactive components, accessibility, and cross-device reliability.",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Bootstrap",
      "Responsive Design",
      "Fluid Typography",
      "Interactive Components",
      "Form Workflows",
      "Accessibility",
      "Cross-Device QA",
    ],
    connectedTo: ["wordpress-cms", "shopify-commerce", "ui-ux-systems"],
    relatedServices: ["web-development", "responsive-design"],
    accent: "#4285FF",
  },
  {
    id: "ui-ux-systems",
    code: "MOD-04 // BLUEPRINT",
    title: "UI/UX & Visual Systems",
    layer: "Design Foundation",
    summary:
      "User flows, wireframes, clickable Adobe XD prototypes, visual hierarchy, and responsive grid systems crafted with development handoff in mind.",
    skills: [
      "UI/UX Design",
      "User Flows",
      "Wireframes",
      "Adobe XD",
      "Adobe Photoshop",
      "Visual Hierarchy",
      "Responsive Grids",
      "Design Handoff",
    ],
    connectedTo: ["frontend-engineering", "wordpress-cms", "shopify-commerce"],
    relatedServices: ["ui-ux-design", "responsive-design"],
    accent: "#54D9E8",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: "01",
    id: "ui-ux-design",
    title: "UI/UX Design",
    shortDesc: "Flows, wireframes, prototypes",
    summary:
      "User-centered wireframes, interface systems, and visual prototypes crafted to guide visitors effortlessly.",
    subpageHeadline: "UI/UX Design for Websites in Bangalore",
    subpageLead:
      "User-centred wireframes, interface systems and visual prototypes designed to guide visitors towards the action you want them to take.",
    approach: [
      "Good design starts with understanding who is using the site and what they need to do. I plan user flows and page structure first, then move into wireframes and visual design, so the final interface is clear, consistent and easy to use.",
      "I hold a BSc in UX Design and Development, so my designs are made with development in mind. That makes the handoff smooth and keeps the finished website true to the design.",
    ],
    deliverables: ["User Flows", "Wireframes", "Adobe XD Prototypes", "Visual Hierarchy"],
    included: [
      "User flows and site structure",
      "Wireframes for key pages",
      "Adobe XD prototypes",
      "Visual hierarchy and layout systems",
      "Responsive layouts for mobile, tablet and desktop",
      "Design handoff ready for development",
    ],
    process: [
      {
        step: "01",
        title: "Understand",
        detail: "We define your audience, goals and the main actions visitors should take.",
      },
      {
        step: "02",
        title: "Structure",
        detail: "I map user flows and create wireframes to agree on layout before visual design.",
      },
      {
        step: "03",
        title: "Design",
        detail: "I design the interface and build a prototype you can click through and review.",
      },
      {
        step: "04",
        title: "Refine & hand off",
        detail: "I refine based on your feedback and prepare the design for development.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between UI and UX design?",
        answer:
          "UX design is about how a website works and flows for the user. UI design is how it looks. Good websites need both to work together.",
      },
      {
        question: "Will I get a prototype before development starts?",
        answer:
          "Yes. I can provide wireframes and a clickable prototype so you can review the experience before anything is built.",
      },
      {
        question: "Can the same person design and develop my website?",
        answer:
          "Yes. I do both, which keeps the finished website faithful to the design and avoids handoff problems.",
      },
    ],
  },
  {
    index: "02",
    id: "web-development",
    title: "Web Development",
    shortDesc: "Custom sites and web apps",
    summary:
      "Custom websites and web apps for businesses — corporate sites, landing pages, and CMS-driven platforms — engineered for speed, reliability, and clean maintainability.",
    subpageHeadline: "Custom Web Development in Bangalore",
    subpageLead:
      "Custom websites for businesses that need more than a template: corporate sites, landing pages, service platforms and content-driven websites that load fast and work on every device.",
    approach: [
      "I build websites around what your business actually needs to do: explain what you offer, build trust and make it easy for visitors to get in touch or buy. Each build starts from a clear page structure and clean, semantic code, so the site stays quick, accessible and easy to maintain.",
      "With 5+ years of experience and 100+ live websites for clients in India, Australia and the UAE, I handle the work from structure and design handoff through front-end development, forms, testing and launch. You deal with one person from first call to go-live.",
    ],
    deliverables: ["HTML5 / CSS3 / JS", "Interactive Components", "Form Workflows", "Clean Architecture"],
    included: [
      "Custom HTML5, CSS3 and JavaScript builds",
      "Interactive components and navigation",
      "Contact and enquiry form workflows",
      "Search-friendly markup, titles and meta descriptions",
      "Performance, accessibility and cross-browser checks",
      "Clean, documented code that is easy to hand over",
    ],
    process: [
      {
        step: "01",
        title: "Discover",
        detail:
          "We talk through your goals, audience, content and deadlines so the scope is clear before any work starts.",
      },
      {
        step: "02",
        title: "Plan & design",
        detail:
          "I map the structure and key pages, then agree the look and feel before development begins.",
      },
      {
        step: "03",
        title: "Build & test",
        detail:
          "I build the site, connect forms and integrations, and test on real devices and browsers.",
      },
      {
        step: "04",
        title: "Launch & support",
        detail:
          "I take the site live, check everything in production and stay available for changes after launch.",
      },
    ],
    faqs: [
      {
        question: "How long does a website take to build?",
        answer:
          "It depends on the number of pages and features. A focused business website usually takes a few weeks, while larger platforms take longer. I confirm a timeline once I understand your requirements.",
      },
      {
        question: "Will my website be SEO friendly?",
        answer:
          "Yes. I use semantic HTML, fast-loading pages, clean URLs, proper page titles and descriptions, and structured data so search engines can understand your site.",
      },
      {
        question: "Do you work with clients outside India?",
        answer:
          "Yes. I have delivered websites for clients in India, Australia and the UAE and work remotely across time zones.",
      },
      {
        question: "Can I update the website myself after launch?",
        answer:
          "Where it makes sense, I set up an easy content workflow and hand the site over with guidance so you can make routine updates yourself.",
      },
    ],
  },
  {
    index: "03",
    id: "shopify-development",
    title: "Shopify Development",
    shortDesc: "Stores and custom themes",
    summary:
      "End-to-end Shopify stores and custom themes — from design to launch — built to showcase products and convert visitors into customers.",
    subpageHeadline: "Shopify Developer in Bangalore",
    subpageLead:
      "End-to-end Shopify stores and custom themes, from design to launch, built to showcase your products and turn visitors into customers.",
    approach: [
      "A good Shopify store is more than a theme with products added. I set up the store structure, build or customise the theme, and shape product, collection and brand pages so shoppers can find what they want and check out without friction.",
      "I have built Shopify stores for fragrance brands in the UAE, including a bilingual English and Arabic store with multi-currency pricing. I can work from your design files or help shape the storefront from scratch.",
    ],
    deliverables: [
      "Custom Theme Development",
      "Product & Collection Pages",
      "Multi-Language & Multi-Currency",
      "Store Setup & Launch",
    ],
    included: [
      "Custom Shopify theme development",
      "Product, collection and landing page design",
      "Multi-language and multi-currency setup",
      "Store setup, navigation and launch",
      "Mobile-first, fast-loading storefronts",
      "Search-friendly page structure for products and collections",
    ],
    process: [
      {
        step: "01",
        title: "Discover",
        detail:
          "We cover your products, brand, markets and how you want customers to shop, so the store is planned around real needs.",
      },
      {
        step: "02",
        title: "Design & structure",
        detail:
          "I plan collections, navigation and page layouts, or follow your approved design files.",
      },
      {
        step: "03",
        title: "Build the store",
        detail:
          "I develop the theme, set up products and collections, and configure languages, currencies and key store settings with your business details.",
      },
      {
        step: "04",
        title: "Test & launch",
        detail: "I test the full shopping journey on mobile and desktop, then take the store live.",
      },
    ],
    faqs: [
      {
        question: "Can you build a Shopify theme from my design?",
        answer:
          "Yes. I can turn an approved design into a custom Shopify theme and replicate each page as designed.",
      },
      {
        question: "Do you support Arabic and multiple currencies?",
        answer:
          "Yes. I have worked on a Shopify store with English and Arabic versions and pricing in several currencies.",
      },
      {
        question: "Do you set up products and collections?",
        answer:
          "Yes. I can structure collections and navigation and set up the store so it is ready for you to manage day to day.",
      },
      {
        question: "Can you work with an existing Shopify store?",
        answer:
          "Yes. I can improve or extend an existing store, such as new pages, layout changes or theme customisation.",
      },
    ],
  },
  {
    index: "04",
    id: "responsive-design",
    title: "Responsive Design",
    shortDesc: "Mobile-first layouts",
    summary:
      "Fluid, mobile-first layouts tested across desktops, tablets, and smartphones for seamless usability.",
    subpageHeadline: "Responsive, Mobile-First Web Design",
    subpageLead:
      "Fluid, mobile-first layouts tested across desktops, tablets and smartphones, so your website works properly wherever visitors open it.",
    approach: [
      "Most visitors arrive on a phone, so I design and build for small screens first and scale up. Layouts, typography and navigation adapt smoothly, and touch targets are sized for real thumbs.",
      "I test across a range of devices and browsers before launch, and I can also fix responsive problems on an existing site that looks broken on mobile or tablet.",
    ],
    deliverables: ["Fluid Typography", "Mobile Navigation", "Touch Ergonomics", "Cross-Device QA"],
    included: [
      "Fluid typography and flexible layouts",
      "Mobile navigation and menus",
      "Touch-friendly buttons and forms",
      "Cross-device and cross-browser testing",
      "Fixes for existing sites that break on mobile",
      "Image and layout handling for faster mobile loading",
    ],
    process: [
      {
        step: "01",
        title: "Discover",
        detail: "Audit screen breakpoints, traffic patterns, and interaction goals.",
      },
      {
        step: "02",
        title: "Plan & design",
        detail: "Establish fluid typography, grid systems, and mobile-first navigation patterns.",
      },
      {
        step: "03",
        title: "Build & test",
        detail: "Implement responsive layouts and verify ergonomics across phones, tablets, and desktops.",
      },
      {
        step: "04",
        title: "Launch & support",
        detail: "Validate production rendering and support ongoing device compatibility.",
      },
    ],
    faqs: [
      {
        question: "Can you make my existing website mobile friendly?",
        answer:
          "Yes. I can review your current site and fix layout, navigation and usability problems on phones and tablets.",
      },
      {
        question: "What does mobile-first mean?",
        answer:
          "It means designing for the smallest screens first and enhancing the layout for larger ones, which keeps mobile experiences fast and focused.",
      },
      {
        question: "Do you test on real devices?",
        answer: "Yes. I check layouts across common screen sizes and browsers before launch.",
      },
    ],
  },
  {
    index: "05",
    id: "cms-development",
    title: "CMS Development",
    shortDesc: "WordPress and CMS builds",
    summary:
      "Tailored WordPress and other CMS-based websites with easy content management, speed optimization, and SEO readiness.",
    subpageHeadline: "WordPress & CMS Website Development",
    subpageLead:
      "Tailored WordPress and other CMS-based websites with easy content management, speed optimisation and SEO readiness.",
    approach: [
      "If you want to update your own content without a developer, a CMS-based site is the right choice. I build WordPress websites, including custom Elementor layouts and theme customisation, so your team can edit pages confidently while the design stays consistent.",
      "I have delivered CMS-driven websites for real estate, healthcare, retail and care-service businesses. Each one is set up with a clean structure, sensible editing options and a proper handover.",
    ],
    deliverables: ["Custom Theme Builds", "Theme Customization", "CMS Handover", "On-Page SEO Setup"],
    included: [
      "Custom WordPress builds, including Elementor",
      "Theme customisation",
      "Easy-to-edit content structure",
      "On-page SEO setup",
      "Speed optimisation",
      "CMS handover and guidance",
    ],
    process: [
      {
        step: "01",
        title: "Discover",
        detail: "Clarify publishing workflows, page templates, and team editing needs.",
      },
      {
        step: "02",
        title: "Plan & design",
        detail: "Structure reusable content blocks, custom post layouts, and visual consistency.",
      },
      {
        step: "03",
        title: "Build & test",
        detail: "Develop WordPress/Elementor templates, optimize assets, and configure on-page SEO.",
      },
      {
        step: "04",
        title: "Launch & support",
        detail: "Deploy cleanly and walk your team through day-to-day content editing.",
      },
    ],
    faqs: [
      {
        question: "Will I be able to edit my own pages?",
        answer:
          "Yes. I build the site so common changes such as text, images and new pages are simple, and I walk you through it at handover.",
      },
      {
        question: "Do you customise existing WordPress themes?",
        answer:
          "Yes. I can customise a theme or build a bespoke layout depending on what your project needs.",
      },
      {
        question: "Can you make my WordPress site faster?",
        answer:
          "Yes. I can review and improve loading speed through lighter layouts, optimised images and cleaner setup.",
      },
    ],
  },
  {
    index: "06",
    id: "website-management",
    title: "Website Management",
    shortDesc: "Updates, backups, security",
    summary:
      "Ongoing updates, backups, security hardening, and performance monitoring to keep your site running smoothly.",
    subpageHeadline: "Website Maintenance & Management",
    subpageLead:
      "Ongoing updates, backups, security hardening and performance monitoring to keep your website running smoothly.",
    approach: [
      "A website needs regular care to stay secure, fast and accurate. I take care of the routine work, including content updates, plugin and software updates, backups and performance checks, so you can focus on your business.",
      "Whether I built your site or not, I can review it, fix issues and set up a simple maintenance routine.",
    ],
    deliverables: ["Content Updates", "Plugin Maintenance", "Uptime & Backups", "Speed Checks"],
    included: [
      "Content and page updates",
      "Plugin and software maintenance",
      "Backups and uptime checks",
      "Security hardening",
      "Speed and performance checks",
      "Fixes for broken layouts or forms",
    ],
    process: [
      {
        step: "01",
        title: "Review",
        detail:
          "I check your site's current state, including speed, security, backups and anything that is broken.",
      },
      {
        step: "02",
        title: "Fix & secure",
        detail: "I fix issues and put backups and updates in place.",
      },
      {
        step: "03",
        title: "Maintain",
        detail: "I handle updates and content changes as you need them.",
      },
      {
        step: "04",
        title: "Monitor",
        detail: "I keep an eye on speed and availability and flag problems early.",
      },
    ],
    faqs: [
      {
        question: "Do you maintain websites you did not build?",
        answer: "Yes. I start with a review of the site and then take over routine maintenance.",
      },
      {
        question: "What does website maintenance include?",
        answer:
          "Typically content updates, plugin and software updates, backups, security checks and performance checks.",
      },
      {
        question: "Can you make small content changes quickly?",
        answer: "Yes. Text, image and page updates are part of ongoing management.",
      },
    ],
  },
];
