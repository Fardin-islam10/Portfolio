import { Hero } from "@/components/sections/Hero";
import { WhyHire } from "@/components/sections/WhyHire";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/ProjectsSection";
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
      <WhyHire />
      <About />
      <Skills />
      <Projects />
      <Certifications />
      <Learning />
      <Education />
      <GitHub />
      <Contact />
    </>
  );
}