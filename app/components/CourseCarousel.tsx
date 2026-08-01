"use client";

import { useEffect, useRef, useState } from "react";
import { getCourses, type Course } from "@/lib/api";
import CourseCard from "./CourseCard";

export default function CourseCarousel() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    let cancelled = false;

    getCourses()
      .then((res) => {
        if (cancelled) return;
        setCourses(res.data.filter((c) => c.is_active));
      })
      .catch(() => {
        if (!cancelled) setCourses([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const updateScrollState = () => {
    const track = trackRef.current;
    if (!track) return;
    setCanScrollPrev(track.scrollLeft > 8);
    setCanScrollNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 8);
  };

  useEffect(() => {
    updateScrollState();
  }, [courses]);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-course-card]");
    const amount = card ? card.offsetWidth + 24 : track.clientWidth * 0.8;
    track.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  if (!loading && courses.length === 0) {
    return null;
  }

  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            Our Courses
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Explore Our <span className="text-emerald-600">Available Courses</span>
          </h2>
          <p className="text-lg text-gray-600">
            Comprehensive biology courses crafted for +2 Science and Medical Entrance aspirants.
          </p>
        </div>

        {loading ? (
          <div className="flex gap-6 overflow-hidden">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="hidden sm:block flex-1 h-72 rounded-3xl bg-gray-100 animate-pulse"
              />
            ))}
            <div className="sm:hidden flex-1 h-72 rounded-3xl bg-gray-100 animate-pulse" />
          </div>
        ) : (
          <div className="relative">
            {/* Prev Button */}
            <button
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollPrev}
              className="hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white shadow-lg border border-gray-100 items-center justify-center text-gray-700 hover:text-emerald-600 hover:border-emerald-200 transition-all disabled:opacity-0 disabled:pointer-events-none"
              aria-label="Previous course"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Carousel Track */}
            <div
              ref={trackRef}
              onScroll={updateScrollState}
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {courses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  className="snap-start shrink-0 w-[85%] sm:w-[45%] lg:w-[31%]"
                />
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={() => scrollByCard(1)}
              disabled={!canScrollNext}
              className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white shadow-lg border border-gray-100 items-center justify-center text-gray-700 hover:text-emerald-600 hover:border-emerald-200 transition-all disabled:opacity-0 disabled:pointer-events-none"
              aria-label="Next course"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
