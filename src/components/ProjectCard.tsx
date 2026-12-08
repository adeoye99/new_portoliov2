import React from 'react';
import { ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
}

function FeaturedVisual({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#141918] via-[#121615] to-[#0d221b] p-6 text-white sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#4EE1A0]/15 blur-2xl"
      />
      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#4EE1A0]/30 bg-[#4EE1A0]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#4EE1A0]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4EE1A0]" />
          Flagship Fintech Project
        </span>
        <span className="font-mono text-xs text-zinc-400">Providus Bank</span>
      </div>

      <div className="relative my-6 grid grid-cols-3 gap-3">
        <div className="col-span-2 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
          <p className="text-[11px] uppercase tracking-wider text-zinc-400">
            Payment Experience
          </p>
          <p className="mt-1 text-lg font-bold text-white">{title}</p>
          <div className="mt-3 h-1.5 w-2/3 rounded-full bg-[#4EE1A0]/70" />
        </div>
        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
          <span className="h-6 w-6 rounded-lg bg-[#4EE1A0]/20 text-center text-xs font-bold leading-6 text-[#4EE1A0]">
            ₦
          </span>
          <p className="text-[11px] font-medium text-zinc-300">Fast Transfers</p>
        </div>
      </div>

      <p className="relative text-xs text-zinc-400">
        {subtitle ?? 'Enterprise Production Application'}
      </p>
    </div>
  );
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isFeatured = Boolean(project.featured);

  return (
    <article
      data-aos="fade-up"
      className={`group flex flex-col overflow-hidden rounded-2xl border border-subtle surface-secondary transition-all duration-300 hover:-translate-y-1 hover:border-accent ${
        isFeatured ? 'md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-12' : ''
      }`}
    >
      <div
        className={`relative w-full overflow-hidden bg-zinc-900 ${
          isFeatured ? 'aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[300px]' : 'aspect-[16/10]'
        }`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <FeaturedVisual title={project.title} subtitle={project.subtitle} />
        )}

        {(project.liveUrl || project.codeUrl) && (
          <div className="absolute inset-0 hidden items-center justify-center gap-4 bg-black/70 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 md:flex md:group-hover:opacity-100 md:group-focus-within:opacity-100">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#4EE1A0] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111113] transition-transform hover:scale-105"
              >
                View Project
              </a>
            )}
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/40 bg-black/50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#4EE1A0] hover:text-[#4EE1A0]"
              >
                View Code
              </a>
            )}
          </div>
        )}
      </div>

      <div className={`flex flex-1 flex-col p-6 sm:p-7 ${isFeatured ? 'lg:col-span-6 lg:justify-center' : ''}`}>
        <div className="flex flex-wrap items-center gap-2">
          {isFeatured && (
            <span className="rounded-md bg-[var(--accent)] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-[#111113]">
              Featured
            </span>
          )}
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-accent-soft px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className={`mt-4 font-bold tracking-tight ${isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
          {project.title}
        </h3>
        {project.subtitle && (
          <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-accent">
            {project.subtitle}
          </p>
        )}
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-subtle pt-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border-b-2 border-accent pb-1 text-xs font-bold uppercase tracking-wider transition-colors hover:text-accent"
            >
              View Project
              <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
          )}

          {project.codeUrl && (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border-b-2 border-transparent pb-1 text-xs font-bold uppercase tracking-wider text-muted transition-colors hover:border-accent hover:text-accent"
            >
              View Code
            </a>
          )}

          {!project.codeUrl && (
            <span className="text-xs font-medium uppercase tracking-wider text-muted">
              Enterprise Production Product · Source Private
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
