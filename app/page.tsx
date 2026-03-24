import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-6 px-4 py-8 md:gap-8 md:px-6 md:py-12">
      <Hero />
      <About />
      <Projects />
      <Footer />
    </main>
  );
}
