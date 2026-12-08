import React, { useState } from 'react';
import { SKILLS, SkillCategory } from '../data/skills';
import ringsPattern from '../starter-code/assets/images/pattern-rings.svg';
import { SectionHeader } from './SectionHeader';

const CATEGORIES: SkillCategory[] = ['All', 'Frameworks', 'Languages & Styling'];

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const visibleSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-b border-subtle py-20 sm:py-24"
    >
      <img
        src={ringsPattern}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-44 bottom-6 w-[400px] opacity-20 dark:opacity-35"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          title="Skills & Technologies"
          description="Core technologies I use to build responsive, maintainable front-end applications."
          action={
            <div
              className="inline-flex flex-wrap gap-2 rounded-xl border border-subtle surface-secondary p-1"
              role="tablist"
              aria-label="Filter skills by category"
            >
              {CATEGORIES.map((category) => {
                const isActive = category === selectedCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-[var(--accent)] text-[#111113]'
                        : 'text-muted hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((skill) => (
            <div
              key={skill.id}
              data-aos="fade-up"
              className="group rounded-2xl border border-subtle surface-secondary p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold tracking-tight transition-colors group-hover:text-accent">
                    {skill.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{skill.experience}</p>
                </div>
                <span className="rounded-md bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-accent">
                  {skill.category === 'Frameworks' ? 'Framework' : 'Core'}
                </span>
              </div>
              <div className="mt-5 h-1 w-10 rounded-full bg-[var(--border-subtle)] transition-all duration-300 group-hover:w-16 group-hover:bg-[var(--accent)]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
