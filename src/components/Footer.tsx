import React from 'react';
import { PROFILE } from '../data/profile';
import { SocialIcons } from './SocialIcons';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-subtle surface-secondary">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="text-base font-bold tracking-tight">
            {PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs text-muted">
            Copyright &copy; {year}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <SocialIcons />
          <a
            href="#top"
            className="text-xs font-semibold uppercase tracking-wider text-muted transition-colors hover:text-accent"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
