"use client";

import { useState, useRef, useEffect } from "react";

const videoTestimonials = [
  {
    id: 1,
    name: "Topper's Confession",
    videoSrc: "/videos/video1.mp4",
    thumbnail: "/videos/thumb1.jpg",
  },
  {
    id: 2,
    name: "1st Topper, MBBS 2025",
    videoSrc: "/videos/video6.mp4",
    thumbnail: "/videos/thumb4.jpg",
  },
  {
    id: 3,
    name: "4th Topper, MBBS 2025 : Views on Personal Lectures",
    videoSrc: "/videos/video5.mp4",
    thumbnail: "/videos/thumb5.jpg",
  },
  {
    id: 4,
    name: "2nd Topper, MBBS 2025",
    videoSrc: "/videos/video2.mp4",
    thumbnail: "/videos/thumb2.jpg",
  },
  {
    id: 5,
    name: "3rd Topper, MBBS 2025",
    videoSrc: "/videos/video3.mp4",
    thumbnail: "/videos/thumb3.jpg",
  },
  {
    id: 6,
    name: "1st Topper, MBBS 2025",
    videoSrc: "/videos/video4.mp4",
    thumbnail: "/videos/thumb4.jpg",
  },
  
];

const testimonials = [
  {
    id: 1,
    name: "Anup Dahal",
    role: "MBBS Rank 4, BDS Rank 1, IOM, TU",
    image: "testimonials/anup.jpg",
    content: "Thank you soo much sir! ✨ It wouldn't have been possible without your support and guidance..! I truly express my gratitude for leading me the correct path throughout my journey! I feel honourable that I am a student of yours, and got to embrace the wonderful classes full of knowledge that were enjoyable all the time!! Truly! You are the favorite one sir!! ❤️",
    rating: 5,
    achievement: "Grateful AKM Biology Graduate",
  },
  {
    id: 2,
    name: "Sunil Baniya",
    role: "MBBS Student, NAIHS, TU",
    image: "/testimonials/sunil.jpg",
    content: "You are the source of inspiration for many of us.. you taught us not only the course content but the value of hardwork and dedication too.. blessed!! And umm... you're not that much old as you always used to tell us.. ❤️",
    rating: 5,
    achievement: "MBBS, NAIHS, TU",
  },
  {
    id: 3,
    name: "Esha Jangra",
    role: "PhD, Botany",
    image: "/testimonials/student3.jpg",
    content: "Thank you sir... Because of you I developed interest in botany and now received doctorate degree in Botany.. would like to express my deep gratitude to you... Whatever I am, it's because of my teacher and you played an important role in making me...",
    rating: 5,
    achievement: "Doctorate Degree in Botany",
  },
  {
    id: 4,
    name: "Prajapati Anish",
    role: "Biology Student",
    image: "/testimonials/anish.jpg",
    content: "One of the best teacher of Botany! Highly Recommended!",
    rating: 5,
    achievement: "Highly Recommends AKM Biology",
  },
  {
    id: 5,
    name: "Ujjawal Shriwastav",
    role: "DM Student (MBBS, MD)",
    image: "/testimonials/ujjwal.jpg",
    content: "I still vividly remember your glycolysis lecture back in 2011 at NAME. The clarity with which you explained the concepts left a lasting impact—I carried that understanding throughout my MBBS and MD. Now, as I pursue my DM, I can still recall your voice and teaching. You remain one of the finest educators I've had the privilege to learn from.",
    rating: 5,
    achievement: "Pursuing DM after MBBS & MD",
  },
  {
    id: 6,
    name: "Akash Raut",
    role: "MBBS, IOM, TU",
    image: "/testimonials/akash.jpg",
    content: "He is the best ❤️❤️❤️",
    rating: 5,
    achievement: "MBBS, IOM | Akash Biology Youtube Channel",
  },
  {
    id: 7,
    name: "Suman Yadav",
    role: "Medical Aspirant",
    image: "/testimonials/student7.jpg",
    content: "God level 🔥🔥🔥. Thanks for making my botany ❤️❤️❤️. Your aura is beyond anyone in this medicine entrance market.",
    rating: 5,
    achievement: "Medicine Entrance Aspirant",
  },
  {
    id: 8,
    name: "Su-Man Gautam",
    role: "Biology Student",
    image: "/testimonials/student8.jpg",
    content: "You're the reason I fell in love with botany. ❤️",
    rating: 5,
    achievement: "Botany Enthusiast",
  },
  {
    id: 9,
    name: "Himal Birajii",
    role: "Biology Student",
    image: "/testimonials/student10.jpg",
    content: "If anyone thinks botany is hard just watch his lecture.. 🙏🏻❤️",
    rating: 5,
    achievement: "Botany Made Easy",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showUnmutePrompt, setShowUnmutePrompt] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoSectionRef = useRef<HTMLDivElement>(null);

  // Show unmute prompt when video section comes into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && isMuted) {
            setShowUnmutePrompt(true);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (videoSectionRef.current) {
      observer.observe(videoSectionRef.current);
    }

    return () => observer.disconnect();
  }, [isMuted]);

  // Hide prompt after 5 seconds
  useEffect(() => {
    if (showUnmutePrompt) {
      const timer = setTimeout(() => {
        setShowUnmutePrompt(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showUnmutePrompt]);

  const handleUnmute = () => {
    if (videoRef.current) {
      videoRef.current.muted = false;
      setIsMuted(false);
      setShowUnmutePrompt(false);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
      if (!isMuted) {
        setShowUnmutePrompt(false);
      }
    }
  };

  // Handle video end - auto advance to next video
  const handleVideoEnd = () => {
    setActiveVideoIndex((prev) => (prev + 1) % videoTestimonials.length);
  };

  // Play video when active video changes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      if (isPlaying) {
        videoRef.current.play().catch(() => {
          // Autoplay might be blocked by browser
          setIsPlaying(false);
        });
      }
    }
  }, [activeVideoIndex, isPlaying]);

  const nextVideoTestimonial = () => {
    setActiveVideoIndex((prev) => (prev + 1) % videoTestimonials.length);
  };

  const prevVideoTestimonial = () => {
    setActiveVideoIndex((prev) => (prev - 1 + videoTestimonials.length) % videoTestimonials.length);
  };

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 lg:py-32 bg-emerald-600 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-500 rounded-full opacity-50 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-700 rounded-full opacity-50 translate-x-1/3 translate-y-1/3" />
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-emerald-500 rounded-full opacity-30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
            Student Success Stories
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            What Our Students Say
          </h2>
          <p className="text-lg text-emerald-100">
            Join thousands of successful students who have transformed their academic journey with AKM Biology.
          </p>
        </div>

        {/* Video Testimonials Carousel */}
        <div ref={videoSectionRef} className="relative max-w-4xl mx-auto mb-20">
          <h3 className="text-2xl font-bold text-white text-center mb-8">Video Testimonials</h3>
          
          {/* Video Player */}
          <div className="relative bg-black rounded-3xl overflow-hidden shadow-2xl">
            {/* Unmute Prompt */}
            {showUnmutePrompt && (
              <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 animate-bounce">
                <button
                  onClick={handleUnmute}
                  className="flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
                >
                  <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                  <span className="font-semibold text-gray-900">Tap to unmute</span>
                </button>
              </div>
            )}

            {/* Mute/Unmute Button - Always visible in corner */}
            <button
              onClick={toggleMute}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center text-white transition-colors"
              aria-label={isMuted ? "Unmute video" : "Mute video"}
            >
              {isMuted ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                </svg>
              )}
            </button>

            <div className="aspect-video">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                onEnded={handleVideoEnd}
                playsInline
                autoPlay
                muted
              >
                <source src={videoTestimonials[activeVideoIndex].videoSrc} type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* Video Title */}
              <div className="absolute bottom-4 left-4 z-10">
                <span className="text-white px-1 py-1.5 rounded-lg text-xl font-medium">
                  {videoTestimonials[activeVideoIndex].name}
                </span>
              </div>
              
              {/* Play/Pause Overlay Button */}
              <button
                onClick={togglePlayPause}
                className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 hover:opacity-100 transition-opacity"
                aria-label={isPlaying ? "Pause video" : "Play video"}
              >
                <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center">
                  {isPlaying ? (
                    <svg className="w-8 h-8 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                    </svg>
                  ) : (
                    <svg className="w-8 h-8 text-emerald-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </div>
              </button>
            </div>
          </div>

          {/* Video Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-6">
            <button
              onClick={prevVideoTestimonial}
              className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
              aria-label="Previous video"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            {/* Video Dots */}
            <div className="flex items-center gap-2">
              {videoTestimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveVideoIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === activeVideoIndex ? "bg-white w-8" : "bg-white/40 hover:bg-white/60"
                  }`}
                  aria-label={`Go to video ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextVideoTestimonial}
              className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
              aria-label="Next video"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Written Testimonials Header */}
        <h3 className="text-2xl font-bold text-white text-center mb-8">Student Reviews</h3>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Main Testimonial Card */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
              {/* Avatar */}
              <div className="flex-shrink-0">
                {testimonials[activeIndex].image ? (
                  <img
                    src={testimonials[activeIndex].image}
                    alt={testimonials[activeIndex].name}
                    className="w-24 h-24 rounded-full object-cover"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.display = "none";
                      const fallback = target.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = "flex";
                    }}
                  />
                ) : null}
                <div
                  className="w-24 h-24 rounded-full bg-emerald-100 items-center justify-center text-3xl font-bold text-emerald-600"
                  style={{ display: testimonials[activeIndex].image ? "none" : "flex" }}
                >
                  {testimonials[activeIndex].name.charAt(0)}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                {/* Rating */}
                <div className="flex justify-center md:justify-start gap-1 mb-4">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-xl text-gray-700 mb-6 leading-relaxed">
                  &quot;{testimonials[activeIndex].content}&quot;
                </blockquote>

                {/* Author */}
                <div className="mb-4">
                  <h4 className="text-lg font-bold text-gray-900">{testimonials[activeIndex].name}</h4>
                  <p className="text-gray-600">{testimonials[activeIndex].role}</p>
                </div>

                {/* Achievement Badge */}
                <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                  {testimonials[activeIndex].achievement}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
              aria-label="Previous testimonial"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === activeIndex ? "bg-white w-8" : "bg-white/40 hover:bg-white/60"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
              aria-label="Next testimonial"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto">
          {[
            { number: "100K+", label: "Students Taught" },
            { number: "17+", label: "Years Experience" },
            { number: "Top", label: "Rankers Every Year" },
            { number: "India & Nepal", label: "Teaching Experience" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-emerald-100">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
