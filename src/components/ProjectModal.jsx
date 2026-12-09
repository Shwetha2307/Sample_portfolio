import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Cpu, Layers, X } from 'lucide-react';
import { EASE_OUT_EXPO } from '../utils/motion';
import { ProjectArtwork } from './ProjectArtwork';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.1] bg-[#111114] shadow-2xl"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-[#09090B]/80 text-[#A1A1AA] backdrop-blur-md transition-colors hover:border-[#A78BFA]/50 hover:text-[#FAFAFA] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <ProjectArtwork variant={project.artwork} />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
                <span className="text-[#A78BFA]">{project.index}</span>
                <span className="text-white/20">/</span>
                <span className="text-[#A1A1AA]">{project.category}</span>
                <span className="text-white/20">/</span>
                <span className="text-[#71717A]">{project.year}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl font-semibold tracking-[-0.025em] text-[#FAFAFA] sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#C4B5FD]">
                {project.subtitle}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
                {project.summary}
              </p>

              {/* System Architecture Flow */}
              <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#09090B]/70 p-4">
                <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A78BFA]">
                  <Cpu className="h-3.5 w-3.5" />
                  <span>System Pipeline</span>
                </div>
                <p className="font-mono text-xs leading-relaxed text-[#FAFAFA]/90">
                  {project.architecture}
                </p>
              </div>

              {/* Engineering Highlights */}
              <div className="mt-6">
                <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
                  <Layers className="h-3.5 w-3.5 text-[#A78BFA]" />
                  <span>Key Capabilities &amp; Design Decisions</span>
                </div>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A1AA]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#A78BFA]/25 bg-[#A78BFA]/[0.08] px-3 py-1 font-mono text-[11px] text-[#E9D5FF]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Footer Actions */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
                <span className="font-mono text-[11px] text-[#71717A]">
                  Status: <span className="text-[#FAFAFA]">{project.status}</span>
                </span>
                <div className="flex items-center gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#FAFAFA] transition-all hover:border-[#A78BFA]/50 hover:bg-[#A78BFA]/15"
                    >
                      <span>View Repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#A78BFA]" />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
