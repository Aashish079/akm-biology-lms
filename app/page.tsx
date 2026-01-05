import { Navbar, Hero, About, Features, Publication, Testimonials, Contact, Footer } from "./components";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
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
