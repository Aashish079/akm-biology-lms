"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";

export default function Hero() {
  const [mobileImageLoaded, setMobileImageLoaded] = useState(false);
  const [desktopImageLoaded, setDesktopImageLoaded] = useState(false);
  const mobileImgRef = useRef<HTMLImageElement>(null);
  const desktopImgRef = useRef<HTMLImageElement>(null);

  // Check if images are already cached/loaded on mount
  useEffect(() => {
    if (mobileImgRef.current?.complete) {
      setMobileImageLoaded(true);
    }
    if (desktopImgRef.current?.complete) {
      setDesktopImageLoaded(true);
    }
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-200 rounded-full opacity-30 blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-60 h-60 bg-teal-200 rounded-full opacity-20 blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-40 h-40 bg-yellow-200 rounded-full opacity-25 blur-2xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16 lg:pt-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              Nepal&apos;s Top Biology Instructor
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Master <span className="text-emerald-600">Biology</span> with{" "}
              <span className="text-emerald-600">Expert Guidance</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
              Join thousands of students who have achieved their dreams. 
              Comprehensive biology courses designed for +2 Science and Medical Entrance preparation.
            </p>

            {/* Mobile Hero Image - Shows only on mobile */}
            <div className="lg:hidden mb-8">
              <div className="relative w-full max-w-sm mx-auto">
                <div className="absolute -top-3 -right-3 w-full h-full bg-emerald-600 rounded-3xl" />
                <div className="relative bg-white rounded-3xl p-3 shadow-2xl overflow-hidden">
                  {/* Skeleton loader */}
                  {!mobileImageLoaded && (
                    <div className="absolute inset-3 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded-2xl animate-pulse" />
                  )}
                  <Image
                    ref={mobileImgRef}
                    src="/Heroimage.png"
                    alt="AKM Sir - Biology Expert"
                    width={400}
                    height={480}
                    className={`w-full h-auto rounded-2xl object-cover transition-all duration-700 ease-out ${
                      mobileImageLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
                    }`}
                    priority
                    onLoad={() => setMobileImageLoaded(true)}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Link
                href="https://us06web.zoom.us/meeting/register/Fngg9PIwR8yzbNKe7OMpEQ"
                className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-emerald-600/30 hover:bg-emerald-700 hover:shadow-emerald-600/40 transition-all"
              >
                Start Learning
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center justify-center rounded-full border-2 border-gray-300 px-8 py-4 text-lg font-semibold text-gray-700 hover:border-emerald-600 hover:text-emerald-600 transition-all"
              >
                Explore Courses
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-3xl sm:text-4xl font-bold text-emerald-600">100K+</div>
                <div className="text-sm text-gray-600">Students Taught</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl sm:text-4xl font-bold text-emerald-600">17+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl sm:text-4xl font-bold text-emerald-600">Top</div>
                <div className="text-sm text-gray-600">Rankers Mentor</div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image (Desktop only) */}
          <div className="relative hidden lg:block">
            <div className="relative z-10">
              {/* Main Image Container */}
              <div className="relative w-full max-w-lg mx-auto">
                {/* Decorative card behind */}
                <div className="absolute -top-4 -right-4 w-full h-full bg-emerald-600 rounded-3xl" />
                
                {/* Image */}
                <div className="relative bg-white rounded-3xl p-4 shadow-2xl overflow-hidden">
                  {/* Skeleton loader */}
                  {!desktopImageLoaded && (
                    <div className="absolute inset-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded-2xl animate-pulse" />
                  )}
                  <Image
                    ref={desktopImgRef}
                    src="/Heroimage.png"
                    alt="AKM Sir - Biology Expert"
                    width={500}
                    height={600}
                    className={`w-full h-auto rounded-2xl object-cover transition-all duration-700 ease-out ${
                      desktopImageLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
                    }`}
                    priority
                    onLoad={() => setDesktopImageLoaded(true)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}
