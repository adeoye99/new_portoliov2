import React from 'react';
import { PROFILE } from '../data/profile';
import ringsPattern from '../starter-code/assets/images/pattern-rings.svg';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-subtle py-16 sm:py-24 lg:py-28"
    >
      <img
        src={ringsPattern}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-12 w-[420px] opacity-25 dark:opacity-45"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-subtle surface-secondary px-3.5 py-1.5 text-xs font-medium text-muted shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#4EE1A0]" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            {PROFILE.headlineIntro}
            <span className="mt-2 block">
              I&apos;m{' '}
              <span className="relative inline-block">
                <span>{PROFILE.shortName}.</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 left-0 right-0 h-1 rounded-full bg-[var(--accent)]"
                />
              </span>
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0">
            {PROFILE.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-bold tracking-wide text-[#111113] transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-90"
            >
              Contact Me
              <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                  clipRule="evenodd"
                />
              </svg>
            </a>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="inline-flex items-center gap-2 rounded-lg border border-subtle surface-secondary px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              Download Resume
              <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M10.75 2.75a.75.75 0 00-1.5 0v8.614L6.295 8.235a.75.75 0 10-1.09 1.03l4.25 4.5a.75.75 0 001.09 0l4.25-4.5a.75.75 0 00-1.09-1.03l-2.955 3.129V2.75z" />
                <path d="M3.5 12.75a.75.75 0 00-1.5 0v2.5A2.75 2.75 0 004.75 18h10.5A2.75 2.75 0 0018 15.25v-2.5a.75.75 0 00-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#4EE1A0]/25 via-transparent to-[#4EE1A0]/10 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-2xl border border-subtle surface-secondary p-2 shadow-xl">
              <div className="aspect-[4/5] overflow-hidden rounded-xl">
                <img
                  src={PROFILE.profileImage}
                  alt={PROFILE.fullName}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="mt-2 flex items-center justify-between rounded-xl surface-elevated px-4 py-3 text-left">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted">
                    Role
                  </p>
                  <p className="text-sm font-semibold">{PROFILE.role}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-accent">{PROFILE.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
