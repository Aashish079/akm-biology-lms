'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar, Hero, About, Features, CourseCarousel, Publication, Testimonials, Contact, Footer } from "./components";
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
