"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

const highlights = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    title: "Top Rated Teacher",
    description: "Given the title of 'Game Changer' by students",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: "17+ Years Teaching",
    description: "Taught in India & Nepal for Medical Entrance",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    title: "Published Author",
    description: "Author of 'Student's Objective Biology' - a trusted entrance prep book",
  },
];

export default function About() {
  const [imageLoaded, setImageLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Check if image is already cached/loaded on mount
  useEffect(() => {
    if (imgRef.current?.complete) {
      setImageLoaded(true);
    }
  }, []);

  return (
    <section id="about" className="py-20 lg:py-32 bg-white scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <div className="relative">
            <div className="relative z-10">
              {/* Decorative elements */}
              <div className="absolute -z-10 top-8 -left-8 w-full h-full bg-emerald-100 rounded-3xl" />
              <div className="absolute -z-10 top-4 -left-4 w-full h-full bg-emerald-200 rounded-3xl" />
              
              {/* Main image */}
              <div className="relative overflow-hidden rounded-3xl">
                {/* Skeleton loader */}
                {!imageLoaded && (
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-pulse" />
                )}
                <Image
                  ref={imgRef}
                  src="/Heroimage2.png"
                  alt="AKM Sir Teaching"
                  width={600}
                  height={500}
                  className={`w-full h-auto object-cover transition-all duration-700 ease-out ${
                    imageLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
                  }`}
                  onLoad={() => setImageLoaded(true)}
                />
              </div>
              
              {/* Experience badge below image */}
              <div className="mt-6 bg-white/95 backdrop-blur rounded-2xl p-6 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-bold text-white">17+</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">Years of Excellence</h4>
                    <p className="text-gray-600">Medical & Paramedical Entrance Expert</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              About the Instructor
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Learn from <span className="text-emerald-600">Nepal&apos;s</span> Leading Biology Expert
            </h2>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              With over 17 years of dedicated teaching experience in medical and paramedical entrance 
              examinations across India and Nepal, AKM Sir has mentored over 100,000 students. He has 
              guided most of the top rankers almost every year in medical entrance examinations. His 
              unique teaching methodology makes complex biology topics easy to understand and remember.
            </p>

            <div className="space-y-6 mb-10">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0 text-emerald-600">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <a 
              href="https://us06web.zoom.us/meeting/register/Fngg9PIwR8yzbNKe7OMpEQ"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-emerald-600 font-semibold hover:gap-4 transition-all"
            >
              Join Our live classes and feel botany like never before!
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
