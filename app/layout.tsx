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
    default: "AKM Biology | CEE Biology & MBBS Entrance Preparation Nepal | Arun Kumar Mahaseth",
    template: "%s | AKM Biology - Nepal's #1 Medical Entrance Expert",
  },
  description:
    "Master CEE Biology & MBBS Entrance with Arun Kumar Mahaseth (AKM Sir) - Nepal's top medical entrance instructor with 17+ years experience. Join 100K+ successful students. Best biology courses in Nepal for CEE-UG, MBBS entrance preparation. Top CEE students made here.",
  keywords: [
    // Primary target keywords
    "CEE Biology",
    "akm sir botany",
    "MBBS Biology",
    "MBBS Entrance",
    "Arun Kumar Mahaseth",
    "Biology Courses in Nepal",
    "CEE Course",
    "Top CEE Students",
    // Secondary keywords
    "AKM Biology",
    "AKM Sir",
    "CEE-UG Biology",
    "CEE preparation",
    "medical entrance preparation Nepal",
    "MBBS entrance Nepal",
    "best biology teacher Nepal",
    "biology classes Kathmandu",
    "+2 biology tuition Nepal",
    "biology online classes Nepal",
    "medical entrance coaching Nepal",
    "entrance exam preparation Nepal",
    "Student's Objective Biology book",
    "biology tutor Nepal",
    "CEE biology classes",
    "MBBS biology coaching",
    "Nepal medical entrance exam",
    "CEE UG Nepal",
    "biology crash course Nepal",
    "best CEE preparation",
    "medical college entrance Nepal",
    "zoology botany Nepal",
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
    siteName: "AKM Biology - CEE & MBBS Entrance Expert",
    title: "AKM Biology | CEE Biology & MBBS Entrance Preparation | Arun Kumar Mahaseth",
    description:
      "Master CEE Biology & MBBS Entrance with Arun Kumar Mahaseth - Nepal's #1 medical entrance instructor. 17+ years experience, 100K+ successful students. Best biology courses in Nepal for CEE-UG preparation.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "AKM Biology - CEE & MBBS Entrance Preparation with Arun Kumar Mahaseth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AKM Biology | CEE Biology & MBBS Entrance | Arun Kumar Mahaseth",
    description:
      "Master CEE Biology & MBBS Entrance with Arun Kumar Mahaseth - Nepal's top instructor. 17+ years, 100K+ students. Best biology courses for CEE-UG preparation.",
    images: ["/og-image.jpg"],
    site: "@akmbiology",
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
    google: "_ybyoL_h7tdwTg8qy6WX2lgf19he6mkAeEaPv0negHs",
    // yandex: "your-yandex-verification-code",
    // yahoo: "your-yahoo-verification-code",
  },
  category: "education",
  icons: {
    icon: '/favicon.ico', // or '/favicon-32x32.png'
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

// JSON-LD Structured Data - Comprehensive SEO Schema
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${siteUrl}/#organization`,
      name: "AKM Biology",
      alternateName: ["AKM Biology Nepal", "Arun Kumar Mahaseth Biology"],
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/favicon.png`,
        width: 512,
        height: 512,
      },
      image: `${siteUrl}/og-image.jpg`,
      description:
        "Nepal's #1 biology education platform for CEE-UG and MBBS entrance preparation. Led by Arun Kumar Mahaseth with 17+ years experience and 100K+ successful students.",
      foundingDate: "2008",
      founder: {
        "@id": `${siteUrl}/#person`,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Kathmandu",
        addressLocality: "Kathmandu",
        addressRegion: "Bagmati",
        addressCountry: "NP",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "27.7172",
        longitude: "85.3240",
      },
      areaServed: {
        "@type": "Country",
        name: "Nepal",
      },
      sameAs: [
        "https://facebook.com/akmbiologyofficial",
        "https://youtube.com/@akmbiologyofficial",
        "https://instagram.com/akmbiologyofficial",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        availableLanguage: ["English", "Nepali"],
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "5000",
        bestRating: "5",
        worstRating: "1",
      },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Arun Kumar Mahaseth",
      alternateName: ["AKM Sir", "AKM", "Arun Mahaseth"],
      jobTitle: "Biology Instructor & Author",
      description:
        "Nepal's top biology instructor specializing in CEE Biology and MBBS Entrance preparation with 17+ years of experience. Author of Student's Objective Biology.",
      image: `${siteUrl}/akm-sir.jpg`,
      url: siteUrl,
      worksFor: {
        "@id": `${siteUrl}/#organization`,
      },
      alumniOf: {
        "@type": "EducationalOrganization",
        name: "Tribhuvan University",
      },
      knowsAbout: [
        "CEE Biology",
        "MBBS Biology",
        "MBBS Entrance",
        "CEE-UG",
        "Medical Entrance Preparation",
        "Zoology",
        "Botany",
        "Biology Education Nepal",
      ],
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Biology Education Expert",
      },
      award: "Top CEE Biology Instructor in Nepal",
      sameAs: [
        "https://facebook.com/akmbiologyofficial",
        "https://youtube.com/@akmbiologyofficial",
        "https://instagram.com/akmbiologyofficial",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "AKM Biology - CEE & MBBS Entrance Preparation",
      alternateName: "AKM Biology Nepal",
      description:
        "Best biology courses in Nepal for CEE-UG and MBBS entrance preparation by Arun Kumar Mahaseth",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "en",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${siteUrl}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: "AKM Biology | CEE Biology & MBBS Entrance Preparation Nepal",
      description:
        "Master CEE Biology & MBBS Entrance with Arun Kumar Mahaseth - Nepal's #1 instructor. Best biology courses for medical entrance preparation.",
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      about: {
        "@id": `${siteUrl}/#organization`,
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${siteUrl}/og-image.jpg`,
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
        ],
      },
    },
    {
      "@type": "Course",
      "@id": `${siteUrl}/#cee-course`,
      name: "CEE Biology Course - Complete MBBS Entrance Preparation",
      alternateName: "CEE-UG Biology Course Nepal",
      description:
        "Comprehensive CEE Biology course for MBBS entrance examination. Nepal's best CEE preparation with Arun Kumar Mahaseth. Covers complete CEE-UG syllabus with top CEE students mentorship.",
      provider: {
        "@id": `${siteUrl}/#organization`,
      },
      instructor: {
        "@id": `${siteUrl}/#person`,
      },
      educationalLevel: "Higher Secondary",
      courseCode: "CEE-BIO-2024",
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: ["online", "onsite"],
        instructor: {
          "@id": `${siteUrl}/#person`,
        },
      },
      teaches: [
        "CEE Biology",
        "MBBS Biology",
        "Zoology",
        "Botany",
        "Medical Entrance Preparation",
      ],
      about: [
        "CEE-UG",
        "MBBS Entrance Nepal",
        "Medical College Entrance",
        "Biology for Medical",
      ],
      inLanguage: ["en", "ne"],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "3500",
        bestRating: "5",
      },
    },
    {
      "@type": "Book",
      "@id": `${siteUrl}/#book`,
      name: "Student's Objective Biology",
      alternateName: "SOB - Student's Objective Biology by AKM Sir",
      author: {
        "@id": `${siteUrl}/#person`,
      },
      bookEdition: "Revised Second Edition",
      bookFormat: "https://schema.org/Paperback",
      numberOfPages: 500,
      inLanguage: "en",
      description:
        "Best-selling biology book for CEE-UG and MBBS entrance preparation in Nepal by Arun Kumar Mahaseth",
      about: [
        "CEE Biology",
        "MBBS Biology",
        "Medical Entrance Preparation",
        "Zoology",
        "Botany",
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.8",
        reviewCount: "2000",
        bestRating: "5",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Who is the best biology teacher for CEE preparation in Nepal?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Arun Kumar Mahaseth (AKM Sir) is widely regarded as Nepal's best biology teacher for CEE-UG and MBBS entrance preparation, with 17+ years of experience and over 100,000 successful students.",
          },
        },
        {
          "@type": "Question",
          name: "What is the best biology course for MBBS entrance in Nepal?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "AKM Biology offers the most comprehensive CEE Biology and MBBS entrance preparation course in Nepal, covering the complete syllabus with expert guidance from Arun Kumar Mahaseth.",
          },
        },
        {
          "@type": "Question",
          name: "How can I prepare for CEE-UG Biology exam?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Join AKM Biology's CEE preparation course led by Arun Kumar Mahaseth. The course includes comprehensive biology classes, practice tests, and the Student's Objective Biology book.",
          },
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${siteUrl}/#services`,
      name: "Biology Education Services",
      description: "Comprehensive biology education services for medical entrance preparation",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "CEE Biology Course",
          description: "Complete CEE-UG biology preparation course",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "MBBS Entrance Coaching",
          description: "Expert coaching for MBBS entrance examination",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "+2 Biology Classes",
          description: "Foundation biology classes for +2 Science students",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Biology Crash Course",
          description: "Intensive revision course for quick preparation",
        },
      ],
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
