'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar, Hero, About, Features, CourseCarousel, Achievements, Publication, Testimonials, Contact, Footer } from "./components";
import { getStoredToken } from '@/lib/auth';

export default function Home() {
  const router = useRouter();

  // Redirect to dashboard if already logged in
  useEffect(() => {
    const token = getStoredToken();
    if (token) {
      router.replace('/dashboard');
    }
  }, [router]);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CourseCarousel />
        <Achievements className="bg-gradient-to-b from-emerald-50/60 via-white to-teal-50/60" />
        <About />
        <Features />
        <Publication />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
