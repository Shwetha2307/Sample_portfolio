import { ArrowUp } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] px-6 py-8 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-3 text-xs text-[#71717A]">
          <span className="font-display font-medium text-[#FAFAFA]">
            {PORTFOLIO.name}
          </span>
          <span>·</span>
          <span className="font-mono">
            &copy; {CURRENT_YEAR} Crafted with React, Tailwind CSS &amp; Framer Motion
          </span>
        </div>

        <a
          href="#top"
          className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A] transition-colors hover:text-[#A78BFA]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
