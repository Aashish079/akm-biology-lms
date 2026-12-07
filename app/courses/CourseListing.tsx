"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CourseCard from "../components/CourseCard";
import { getCourses, type Course } from "@/lib/api";

// Fetched in the browser: the site is a static export, so a server fetch would
// freeze whatever the API returned at build time.
export default function CourseListing() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCourses()
      .then((res) => setCourses(res.data.filter((c) => c.is_active)))
      .catch(() => setCourses([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="relative z-10 w-full max-w-6xl mx-auto pt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-72 rounded-3xl bg-gray-100 animate-pulse" />
        ))}
      </div>
    );
  }

  return courses.length > 0 ? (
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
  );
}
