import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/ProjectsSection";
import { Research } from "@/components/sections/Research";
import { Certifications } from "@/components/sections/Certifications";
import { Learning } from "@/components/sections/Learning";
import { Education } from "@/components/sections/Education";
import { GitHub } from "@/components/sections/GitHub";
import { Contact } from "@/components/sections/Contact";
import { hasProfilePhoto, hasResume } from "@/lib/files";

export default function HomePage() {
  return (
    <>
      <Hero
        hasPhoto={hasProfilePhoto()}
        hasResume={hasResume()}
      />
      <About />
      <Skills />
      <Projects />
      <Research />
      <Certifications />
      <Learning />
      <Education />
      <GitHub />
      <Contact />
    </>
  );
}