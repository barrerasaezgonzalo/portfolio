"use client";
import ProfileHeader from "./ProfileHeader";
import ProjectCard from "./ProjectCard";
import Technologies from "./Technologies";
import ContactForm from "./ContactForm";
import Footer from "./Footer";
import { projects } from "@/app/constants";

export default function ProjectsShowcase() {
  return (
    <main
      className="relative min-h-screen overflow-hidden bg-cover bg-center bg-scroll text-white md:bg-fixed"
      style={{ backgroundImage: "url('/bg.webp')" }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#080b13]/50 backdrop-blur-[2px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-black/10 via-transparent to-[#080b13]/90"
      />

      <section
        aria-label="Portfolio"
        className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-start px-4 pt-4 md:pt-12 pb-8 sm:px-6 md:px-12"
      >
        <ProfileHeader />

        <section
          aria-label="Featured projects"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </section>

        <Technologies />

        <ContactForm />

        <Footer />
      </section>
    </main>
  );
}
