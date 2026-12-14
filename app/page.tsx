
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import About from "./components/about";
import ExperienceSection from "./components/experience";
import Skills from "./components/skills";
import Project from "./components/project";
import Certificate from "./components/certificate";
import Contact from "./components/contact";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070b12] text-[#e8eef8]">
      <Navbar />
      <Hero />
      <About />
      <ExperienceSection />
      <Project />
      <Skills />
      <Certificate />
      <Contact />

      <footer className="relative border-t border-white/[0.08] bg-[#070b12] px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Muhammad Iftikharul Ramadhan. All
            rights reserved.
          </p>

          <p className="text-xs tracking-wide text-slate-600">
            Full-Stack Developer · Frontend Developer · Software Quality
            Assurance
          </p>
        </div>
      </footer>
    </main>
  );
}
