import React from 'react';
import { EXPERIENCE_TIMELINE } from '../data/experience';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SectionHeader } from './SectionHeader';

export function AboutExperience() {
  return (
    <section id="about" className="border-b border-subtle py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Background"
          title="About & Experience"
          description="Companies and domains I've worked across — spanning banking, fintech payments, and e-commerce."
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-subtle surface-secondary p-6 sm:p-8">
              <h3 className="text-xl font-bold tracking-tight">
                Building thoughtful fintech &amp; commerce interfaces
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {PROFILE.aboutSummary}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-subtle pt-6">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted">
                    Current Company
                  </p>
                  <p className="mt-1 text-sm font-semibold text-accent">
                    {PROFILE.currentCompany}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted">
                    Domains
                  </p>
                  <p className="mt-1 text-sm font-semibold">Fintech &amp; E-Commerce</p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted">
                    Primary Stack
                  </p>
                  <p className="mt-1 text-sm font-semibold">React &amp; TypeScript</p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted">
                    Selected Work
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    {PROJECTS.length} Projects
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="relative space-y-6 border-l border-subtle pl-6 sm:pl-8">
              {EXPERIENCE_TIMELINE.map((item) => (
                <li key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-accent surface-primary sm:-left-[39px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  </span>

                  <div className="rounded-2xl border border-subtle surface-secondary p-6 transition-colors duration-200 hover:border-accent">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold">{item.organization}</h3>
                        <p className="text-sm font-medium text-muted">{item.role}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-subtle surface-elevated px-3 py-1 text-xs font-medium text-muted">
                          {item.industry}
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            item.current
                              ? 'bg-accent-soft text-accent'
                              : 'border border-subtle text-muted'
                          }`}
                        >
                          {item.period}
                        </span>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {item.projects && item.projects.length > 0 && (
                      <div className="mt-5 border-t border-subtle pt-4">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                          Featured Product Under {item.organization}
                        </p>
                        <div className="mt-2.5 space-y-2.5">
                          {item.projects.map((proj) => (
                            <a
                              key={proj.name}
                              href={proj.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/proj flex items-center justify-between gap-4 rounded-xl border border-subtle surface-elevated px-4 py-3 transition-colors duration-200 hover:border-accent"
                            >
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-bold transition-colors group-hover/proj:text-accent">
                                    {proj.name}
                                  </span>
                                  {proj.badge && (
                                    <span className="rounded-md bg-accent-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
                                      {proj.badge}
                                    </span>
                                  )}
                                </div>
                                <p className="mt-0.5 text-xs text-muted">
                                  {proj.description}
                                </p>
                              </div>

                              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold uppercase tracking-wider text-accent">
                                Visit
                                <svg
                                  viewBox="0 0 20 20"
                                  className="h-3.5 w-3.5 fill-current transition-transform group-hover/proj:-translate-y-0.5 group-hover/proj:translate-x-0.5"
                                  aria-hidden="true"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
