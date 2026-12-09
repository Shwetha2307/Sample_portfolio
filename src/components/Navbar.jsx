import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';
import { useActiveSection } from '../hooks/useActiveSection';
import { EASE_OUT_EXPO } from '../utils/motion';

const SECTION_IDS = PORTFOLIO.navLinks.map((link) => link.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.07] bg-[#09090B]/75 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        {/* Typographic wordmark (no avatar/photo) */}
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 text-sm font-medium tracking-tight text-[#FAFAFA]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A78BFA] opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A78BFA]" />
          </span>
          <span className="font-display text-[15px] font-semibold tracking-[-0.02em]">
            {PORTFOLIO.name}
          </span>
          <span className="hidden font-mono text-[11px] text-[#71717A] sm:inline">
            / AI &amp; Systems
          </span>
        </a>

        {/* Minimal Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-white/[0.07] bg-[#111114]/70 p-1 backdrop-blur-md md:flex"
        >
          {PORTFOLIO.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[#FAFAFA]'
                    : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                    className="absolute inset-0 rounded-full bg-white/[0.08] ring-1 ring-[#A78BFA]/30"
                  />
                ) : null}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Action */}
        <div className="hidden items-center md:flex">
          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#FAFAFA] transition-all duration-300 hover:border-[#A78BFA]/50 hover:bg-[#A78BFA]/10"
          >
            <span>Connect</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#A78BFA] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-[#FAFAFA] transition-colors hover:border-[#A78BFA]/45 md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown Sheet */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            className="border-b border-white/[0.08] bg-[#09090B]/95 px-6 pb-6 pt-3 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-1">
              {PORTFOLIO.navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    activeSection === link.id
                      ? 'bg-[#A78BFA]/12 text-[#FAFAFA]'
                      : 'text-[#A1A1AA] hover:bg-white/[0.04] hover:text-[#FAFAFA]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
