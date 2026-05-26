import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <footer className="text-center py-8 text-secondary text-sm border-t border-white/5">
        <p>© {new Date().getFullYear()} Onur Akbaş. Tüm hakları saklıdır.</p>
      </footer>
    </>
  );
}
