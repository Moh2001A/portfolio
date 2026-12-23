import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Portfolio } from "@/components/sections/Portfolio";
import { Skills } from "@/components/sections/Skills";
import { projects } from "@/lib/data";

export default function Home() {
  return (
    <div className="flex min-h-screen justify-center bg-frame p-2 md:p-5">
      <div className="w-full max-w-[1100px] overflow-clip rounded-3xl bg-surface text-white shadow-2xl shadow-black/30">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          {projects.length > 0 && <Portfolio />}
          <Contact />
        </main>
        <Footer />
      </div>
      <BackToTop />
    </div>
  );
}
