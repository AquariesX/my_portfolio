import Navbar from "@/components/ui/Navbar";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import CommandPalette from "@/components/command-palette/CommandPalette";
import ProjectCaseStudy from "@/components/projects/ProjectCaseStudy";
import { ProjectDrawerProvider } from "@/components/projects/ProjectDrawerContext";

export default function Home() {
  return (
    <ProjectDrawerProvider>
      <div className="min-h-screen bg-night text-white">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </main>
        <Footer />
        <ProjectCaseStudy />
        <CommandPalette />
      </div>
    </ProjectDrawerProvider>
  );
}
