export interface ChapterDef {
  id: string;
  number: string;
  slug: string;
  label: string;
  subtitle: string;
  systemState: string;
}

export const CHAPTERS: ChapterDef[] = [
  {
    id: "signal",
    number: "01",
    slug: "Signal",
    label: "The Signal",
    subtitle: "An idea begins",
    systemState: "INIT // VECTOR PULSE",
  },
  {
    id: "blueprint",
    number: "02",
    slug: "Blueprint",
    label: "The Blueprint",
    subtitle: "Understanding the architecture",
    systemState: "GRID // STRUCTURAL MAP",
  },
  {
    id: "engine",
    number: "03",
    slug: "Engine",
    label: "The Engine",
    subtitle: "Building capabilities",
    systemState: "MODULES // ACTIVE NODES",
  },
  {
    id: "build",
    number: "04",
    slug: "Build",
    label: "The Build",
    subtitle: "Creating products",
    systemState: "OUTPUT // LIVE PRODUCTS",
  },
  {
    id: "pipeline",
    number: "05",
    slug: "Pipeline",
    label: "The Pipeline",
    subtitle: "Engineering experience",
    systemState: "FLOW // CAREER DELIVERY",
  },
  {
    id: "knowledge",
    number: "06",
    slug: "Knowledge",
    label: "The Knowledge Base",
    subtitle: "Continuous learning",
    systemState: "ARCHIVE // CREDENTIALS",
  },
  {
    id: "live-system",
    number: "07",
    slug: "Live System",
    label: "The Live System",
    subtitle: "Proof of work",
    systemState: "NETWORK // ENDORSEMENTS",
  },
  {
    id: "documentation",
    number: "08",
    slug: "Documentation",
    label: "The Documentation",
    subtitle: "Sharing ideas",
    systemState: "JOURNAL // RESEARCH LAYER",
  },
  {
    id: "next-build",
    number: "09",
    slug: "Next Build",
    label: "The Next Build",
    subtitle: "Collaboration",
    systemState: "CONVERGE // START DIALOGUE",
  },
];
