"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

export default function Publication() {
  const [imageLoaded, setImageLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Check if image is already cached/loaded on mount
  useEffect(() => {
    if (imgRef.current?.complete) {
      setImageLoaded(true);
    }
  }, []);

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-amber-50 via-white to-orange-50 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Published Work
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Student&apos;s <span className="text-amber-600">Objective Biology</span>
            </h2>

            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              One of the most trusted and comprehensive books for medical entrance examination 
              preparation. Written by <span className="font-semibold text-gray-900">Arun Kumar Mahaseth (AKM Sir)</span> along 
              with B.S. Mishra, this book has become an essential resource for students preparing 
              for CEE-UG and other medical entrance exams.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-gray-600"><span className="font-medium text-gray-900">Volume I - Zoology:</span> Comprehensive coverage of animal biology with objective questions</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-gray-600"><span className="font-medium text-gray-900">Volume II - Botany:</span> Complete plant biology with exam-focused objective questions</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-gray-600"><span className="font-medium text-gray-900">Revised Second Edition:</span> Updated content aligned with latest CEE-UG syllabus</p>
              </div>
            </div>

            {/* Book Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                <div className="text-2xl font-bold text-amber-600 mb-1">Samiksha</div>
                <div className="text-sm text-gray-600">Objective Series</div>
              </div>
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                <div className="text-2xl font-bold text-amber-600 mb-1">CEE-UG</div>
                <div className="text-sm text-gray-600">Exam Focused</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://www.daraz.com.np/products/students-objective-biology-for-cee-2nd-edition-for-mbbs-entrance-i117480372.html"
                className="inline-flex items-center justify-center rounded-full bg-amber-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-amber-600/30 hover:bg-amber-700 hover:shadow-amber-600/40 transition-all"
              >
                Get Your Copy
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right - Book Image */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative z-10">
              {/* Decorative elements */}
              <div className="absolute -z-10 top-8 -right-8 w-full h-full bg-amber-100 rounded-3xl" />
              <div className="absolute -z-10 top-4 -right-4 w-full h-full bg-amber-200 rounded-3xl" />
              
              {/* Main image */}
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                {/* Skeleton loader */}
                {!imageLoaded && (
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-100 via-amber-50 to-amber-100 animate-pulse" />
                )}
                <Image
                  ref={imgRef}
                  src="/Student'sObjectiveBiology.png"
                  alt="Student's Objective Biology - Volume I Zoology & Volume II Botany by Arun Kumar Mahaseth"
                  width={700}
                  height={500}
                  className={`w-full h-auto object-cover transition-all duration-700 ease-out ${
                    imageLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
                  }`}
                  onLoad={() => setImageLoaded(true)}
                />
                
                {/* Badge overlay */}
                <div className={`absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg transition-all duration-500 ${
                  imageLoaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
                }`}>
                  Revised 2nd Edition
                </div>
              </div>
            </div>

            {/* Author info card */}
            <div className="mt-6 bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-amber-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900">Arun Kumar Mahaseth</h4>
                  <p className="text-gray-600">Co-Author &amp; Medical Entrance Expert</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
