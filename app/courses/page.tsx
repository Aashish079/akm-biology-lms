import type { Metadata } from "next";
import Link from "next/link";
import VideoThumbnail from "../components/VideoThumbnail";
import Achievements from "../components/Achievements";
import CourseListing from "./CourseListing";

export const metadata: Metadata = {
  title: "CEE Biology Courses | MBBS Entrance Preparation Nepal",
  description:
    "Best CEE Biology courses and MBBS entrance preparation in Nepal by Arun Kumar Mahaseth. Comprehensive biology courses for CEE-UG, +2 Science. Join Nepal's top CEE students.",
  keywords: [
    "CEE Biology course",
    "MBBS entrance course Nepal",
    "CEE-UG preparation",
    "biology courses Nepal",
    "medical entrance coaching",
    "AKM Biology courses",
    "best CEE preparation Nepal",
  ],
  openGraph: {
    title: "CEE Biology Courses | MBBS Entrance Preparation | AKM Biology",
    description:
      "Best CEE Biology courses in Nepal by Arun Kumar Mahaseth. Comprehensive MBBS entrance preparation for top CEE students.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CEE Biology Courses | MBBS Entrance | AKM Biology",
    description:
      "Best CEE Biology courses in Nepal by Arun Kumar Mahaseth. Join Nepal's top CEE students.",
  },
  alternates: {
    canonical: "/courses",
  },
};

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Navbar spacer */}
      <div className="h-16" />

      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-200 rounded-full opacity-30 blur-3xl" />
          <div className="absolute top-1/2 -left-40 w-60 h-60 bg-teal-200 rounded-full opacity-20 blur-3xl" />
          <div className="absolute bottom-20 right-1/4 w-40 h-40 bg-yellow-200 rounded-full opacity-25 blur-2xl" />
        </div>

        <CourseListing />

        {/* CEE 2083 Achievements */}
        <Achievements className="z-10" />

        {/* Free Content Section */}
        <div className="relative z-10 w-full max-w-6xl mx-auto mt-20 pb-20">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4">
            Get Benefits from the <span className="text-emerald-600">Free Content</span>
          </h2>
          <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
            Start learning biology with our free YouTube videos while you wait for the full courses!
          </p>

          {/* Video Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {[
              { id: "D83HEQFHBw4", title: "CEE 2081 MEMORY BASED QUESTIONS; Part :28 (UNIT: ECOLOGY AND ENVIRONMENT)" },
              { id: "2kwlURB-XIo", title: "CEE 2081 MEMORY BASED QUESTIONS; Part :27 (UNIT: ECOLOGY AND ENVIRONMENT)" },
              { id: "Q87MOdcyfu8", title: "CEE 2081 MEMORY BASED QUESTIONS; Part :26 (UNIT: ECOLOGY AND ENVIRONMENT)" },
              { id: "0_inR5gdP6Y", title: "CEE 2081 MEMORY BASED QUESTIONS; Part :25 (UNIT: BASIC COMPONENT OF LIFE AND BIODIVERSITY)" },
              { id: "SZtVzC-ZICo", title: "CEE 2081 MEMORY BASED QUESTIONS; Part :24 (UNIT: BASIC COMPONENT OF LIFE AND BIODIVERSITY)" },
              { id: "igIArHafjQc", title: "CEE 2081 MEMORY BASED QUESTIONS; Part :23 (UNIT: BASIC COMPONENT OF LIFE AND BIODIVERSITY)" },
              { id: "BnFjmvccVB0", title: "CEE 2081 MEMORY BASED QUESTIONS; Part :22 (UNIT: PLANT PHYSIOLOGY AND ANATOMY)" },
              { id: "LMaNkJBzMZ8", title: "CEE 2081 MEMORY BASED QUESTIONS; Part :21 (UNIT: PLANT PHYSIOLOGY AND ANATOMY)" },
            ].map((video) => (
              <Link
                key={video.id}
                href={`https://www.youtube.com/watch?v=${video.id}&list=PL7NEb9-zeMtTiBqy8GFjBy-r9UDMNqqkw`}
                target="_blank"
                className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:border-emerald-200 transition-all"
              >
                <VideoThumbnail videoId={video.id} title={video.title} />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors line-clamp-2">
                    {video.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          {/* Access Playlist Button */}
          <div className="text-center">
            <p className="text-gray-600 mb-4">Access the whole playlist:</p>
            <Link
              href="https://www.youtube.com/playlist?list=PL7NEb9-zeMtTiBqy8GFjBy-r9UDMNqqkw"
              target="_blank"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-red-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-red-600/30 hover:bg-red-700 hover:shadow-red-600/40 transition-all"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              Watch Full Playlist on YouTube
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
