import React from 'react';
import { PROJECTS } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { SectionHeader } from './SectionHeader';

export function Projects() {
  return (
    <section id="projects" className="border-b border-subtle py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Selected Work"
          title="Projects"
          description="Production fintech work alongside interactive React web applications."
          action={
            <a
              href="#contact"
              className="inline-flex items-center border-b-2 border-accent pb-1.5 text-sm font-bold uppercase tracking-wider transition-colors hover:text-accent"
            >
              Contact Me
            </a>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
