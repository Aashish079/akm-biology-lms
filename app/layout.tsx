import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://akmbiology.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#059669",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AKM Biology | Nepal's Leading Medical Entrance Biology Expert",
    template: "%s | AKM Biology",
  },
  description:
    "Master Biology with AKM Sir - Nepal's top medical entrance instructor with 17+ years experience. Join 100K+ successful students. Comprehensive courses for +2 Science & CEE-UG preparation.",
  keywords: [
    "biology classes Nepal",
    "medical entrance preparation",
    "CEE-UG biology",
    "AKM biology",
    "Arun Kumar Mahaseth",
    "+2 biology tuition",
    "MBBS entrance Nepal",
    "biology online classes",
    "medical entrance coaching",
    "biology tutor Kathmandu",
    "entrance exam preparation Nepal",
    "Student's Objective Biology",
    "best biology teacher Nepal",
  ],
  authors: [{ name: "Arun Kumar Mahaseth (AKM Sir)" }],
  creator: "AKM Biology",
  publisher: "AKM Biology",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "AKM Biology",
    title: "AKM Biology | Nepal's Leading Medical Entrance Biology Expert",
    description:
      "Master Biology with AKM Sir - Nepal's top medical entrance instructor with 17+ years experience. Join 100K+ successful students preparing for medical entrance exams.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "AKM Biology - Master Biology with Expert Guidance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AKM Biology | Nepal's Leading Medical Entrance Biology Expert",
    description:
      "Master Biology with AKM Sir - 17+ years experience, 100K+ students. Comprehensive courses for +2 Science & CEE-UG preparation.",
    images: ["/og-image.jpg"],
    creator: "@akmbiology",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
    // yahoo: "your-yahoo-verification-code",
  },
  category: "education",
};

// JSON-LD Structured Data
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${siteUrl}/#organization`,
      name: "AKM Biology",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.png`,
      },
      description:
        "Nepal's leading biology education platform for medical entrance preparation",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kathmandu",
        addressCountry: "Nepal",
      },
      sameAs: [
        "https://facebook.com/akmbiologyofficial",
        "https://youtube.com/@akmbiologyofficial",
        "https://instagram.com/akmbiologyofficial",
      ],
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Arun Kumar Mahaseth",
      alternateName: "AKM Sir",
      jobTitle: "Biology Instructor & Author",
      description:
        "Nepal's top biology instructor with 17+ years of experience in medical entrance preparation",
      worksFor: {
        "@id": `${siteUrl}/#organization`,
      },
      knowsAbout: ["Biology", "Medical Entrance Preparation", "CEE-UG", "Zoology", "Botany"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "AKM Biology",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      potentialAction: {
        "@type": "SearchAction",
        target: `${siteUrl}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Course",
      name: "Medical Entrance Biology Course",
      description:
        "Comprehensive biology course for CEE-UG and medical entrance examination preparation",
      provider: {
        "@id": `${siteUrl}/#organization`,
      },
      instructor: {
        "@id": `${siteUrl}/#person`,
      },
      educationalLevel: "Higher Secondary",
      about: ["Biology", "Zoology", "Botany", "Medical Entrance"],
    },
    {
      "@type": "Book",
      name: "Student's Objective Biology",
      author: {
        "@id": `${siteUrl}/#person`,
      },
      bookEdition: "Revised Second Edition",
      bookFormat: "https://schema.org/Paperback",
      numberOfPages: 500,
      about: ["Biology", "Medical Entrance Preparation", "Zoology", "Botany"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
