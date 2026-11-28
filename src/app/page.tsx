"use client";

import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ProjectsGrid from "@/components/ProjectsGrid";
import ExperienceList from "@/components/ExperienceList";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import SectionTitle from "@/components/SectionTitle";

export default function Home() {
  return (
    <div className="portfolio-wrapper">
      <Hero />
      <AboutSection />


      <section id="skills" className="section container">
        <SectionTitle part={3} label="Technical Skills" />
        <SkillsSection />
      </section>

      <section id="experience" className="section container">
        <SectionTitle part={4} label="Work Experience" />
        <ExperienceList />
      </section>

      <section id="projects" className="section container">
        <SectionTitle part={5} label="Projects" />
        <ProjectsGrid />
      </section>

      <section id="education" className="section container">
        <SectionTitle part={6} label="Education & Certifications" />
        <EducationSection />
      </section>

      <section id="contact" className="section container">
        <SectionTitle part={7} label="Get In Touch" />
        <ContactSection />
      </section>
    </div>
  );
}
