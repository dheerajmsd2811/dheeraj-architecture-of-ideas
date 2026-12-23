import type { Metadata, Viewport } from "next";
import "./globals.css";
import { PROFILE, SITE_URL } from "@/data/profile";
import { FAQS } from "@/data/journey";

export const viewport: Viewport = {
  themeColor: "#080B12",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dheeraj — Developer Ecosystem | The Architecture of Ideas",
    template: "%s | Dheeraj Kumar",
  },
  description:
    "Dheeraj Kumar — Bangalore-based Web Developer, WordPress Developer, Shopify Developer & UI/UX Designer with 5+ years and 100+ live websites across India, Australia, and the UAE.",
  keywords: [
    "Dheeraj Kumar",
    "Web Developer in Bangalore",
    "WordPress Developer",
    "Shopify Developer",
    "Frontend Developer",
    "UI/UX Designer",
    "Developer Ecosystem",
  ],
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": `${SITE_URL}/rss.xml`,
    },
  },
  icons: {
    icon: [{ url: "/assets/favicon.svg", type: "image/svg+xml" }],
    apple: "/assets/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Dheeraj — Developer Ecosystem",
    title: "Dheeraj — The Architecture of Ideas",
    description: PROFILE.tagline,
    images: [
      {
        url: "/assets/og-image.png",
        width: 1200,
        height: 630,
        alt: "Dheeraj Kumar — Developer Ecosystem",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dheeraj — The Architecture of Ideas",
    description: PROFILE.tagline,
    images: ["/assets/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    alternateName: PROFILE.brandName,
    jobTitle: PROFILE.role,
    description: PROFILE.tagline,
    url: SITE_URL,
    email: `mailto:${PROFILE.email}`,
    telephone: PROFILE.phone,
    birthDate: "1998-11-28",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: PROFILE.education,
    },
    knowsAbout: [
      "Web Development",
      "Shopify Development",
      "UI/UX Design",
      "Responsive Web Design",
      "WordPress",
      "HTML5",
      "CSS3",
      "JavaScript",
    ],
    sameAs: PROFILE.socials.map((s) => s.url),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Dheeraj — Developer Ecosystem",
    alternateName: "The Architecture of Ideas",
    url: SITE_URL,
    description: PROFILE.openingSupport,
    author: { "@type": "Person", name: PROFILE.name },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.slice(0, 4).map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="bg-[#080B12] text-[#F5F7FA] selection:bg-[#4285FF]/30 selection:text-[#F5F7FA]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personSchema, websiteSchema, faqSchema]),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-[#4285FF] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F5F7FA]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
