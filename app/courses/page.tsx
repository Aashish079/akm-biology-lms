import type { Metadata } from "next";
import Link from "next/link";
import VideoThumbnail from "../components/VideoThumbnail";
import CourseCard from "../components/CourseCard";
import Achievements from "../components/Achievements";
import { getCourses, type Course } from "@/lib/api";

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

// Without this, Next prerenders the page at build time and freezes whatever
// the API returned then (often nothing -> "Coming Soon"). Refetch every minute.
export const revalidate = 60;

export default async function CoursesPage() {
  let courses: Course[] = [];
  try {
    const res = await getCourses();
    courses = res.data.filter((c) => c.is_active);
  } catch {
    courses = [];
  }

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

        {courses.length > 0 ? (
          /* Course Listing */
          <div className="relative z-10 w-full max-w-6xl mx-auto pt-12">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                Our Courses
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Explore Our <span className="text-emerald-600">Available Courses</span>
              </h1>
              <p className="text-lg text-gray-600">
                Comprehensive biology courses crafted for +2 Science and Medical Entrance aspirants.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>
        ) : (
          /* Coming Soon fallback (shown if there are no active courses yet, or the API is unreachable) */
          <div className="relative z-10 text-center max-w-2xl mx-auto">
            {/* Icon */}
            <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <svg
                className="w-12 h-12 text-emerald-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              Under Development
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Courses <span className="text-emerald-600">Coming Soon</span>
            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
              We&apos;re working hard to bring you comprehensive biology courses for +2 Science
              and Medical Entrance preparation. Stay tuned for an amazing learning experience!
            </p>

            {/* Features preview */}
            <div className="grid sm:grid-cols-3 gap-4 mb-10">
              <div className="bg-white/80 backdrop-blur rounded-2xl p-4 shadow-sm border border-gray-100">
                <div className="text-emerald-600 font-bold text-lg">+2 Biology</div>
                <div className="text-sm text-gray-600">Complete curriculum</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-2xl p-4 shadow-sm border border-gray-100">
                <div className="text-emerald-600 font-bold text-lg">Medical Entrance</div>
                <div className="text-sm text-gray-600">CEE-UG preparation</div>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-2xl p-4 shadow-sm border border-gray-100">
                <div className="text-emerald-600 font-bold text-lg">Crash Course</div>
                <div className="text-sm text-gray-600">Intensive revision</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-emerald-600/30 hover:bg-emerald-700 hover:shadow-emerald-600/40 transition-all"
              >
                <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Home
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center rounded-full border-2 border-gray-300 px-8 py-4 text-lg font-semibold text-gray-700 hover:border-emerald-600 hover:text-emerald-600 transition-all"
              >
                Get Notified
              </Link>
            </div>
          </div>
        )}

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
