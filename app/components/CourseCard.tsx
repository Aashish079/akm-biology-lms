"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { type Course } from "@/lib/api";
import { isAuthenticated } from "@/lib/auth";

interface CourseCardProps {
  course: Course;
  className?: string;
}

export default function CourseCard({ course, className = "" }: CourseCardProps) {
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    setAuthed(isAuthenticated());
  }, []);

  return (
    <div
      data-course-card
      className={`bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-emerald-200 transition-all duration-300 flex flex-col ${className}`}
    >
      <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mb-6">
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-3">{course.title}</h3>
      <p className="text-gray-600 leading-relaxed mb-6 flex-1 line-clamp-4">
        {course.description || "Comprehensive biology course designed to help you succeed."}
      </p>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
        <span className="text-2xl font-bold text-emerald-600">
          Rs. {course.price.toLocaleString()}
        </span>
        <Link
          href={authed ? `/enroll?id=${course.id}` : "/login"}
          className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
        >
          Enroll Now
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
