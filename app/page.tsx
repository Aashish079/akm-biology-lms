import { Navbar, Hero, About, Features, Testimonials, Footer } from "./components";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
