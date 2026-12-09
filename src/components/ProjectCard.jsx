import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EASE_OUT_EXPO } from '../utils/motion';
import { ProjectArtwork } from './ProjectArtwork';
import { GlowCard } from './ui/GlowCard';

export function ProjectCard({ project, featured = false, onSelect }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
      whileHover={{ y: -4 }}
      className={featured ? 'md:col-span-2' : ''}
    >
      <GlowCard
        onClick={() => onSelect(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onSelect(project);
          }
        }}
        className="h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]/70"
      >
        <div
          className={`flex h-full flex-col ${
            featured ? 'lg:grid lg:grid-cols-12' : ''
          }`}
        >
          {/* Bespoke Abstract Schematic Visual */}
          <div className={featured ? 'lg:col-span-6' : ''}>
            <ProjectArtwork variant={project.artwork} featured={featured} />
          </div>

          {/* Project Copy & Metadata */}
          <div
            className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
              featured ? 'lg:col-span-6 lg:p-8' : ''
            }`}
          >
            <div>
              {/* Top Meta Row */}
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-[#A78BFA]">
                    {project.index}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-white/20" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
                    {project.category}
                  </span>
                </div>

                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.02] text-[#A1A1AA] transition-all duration-300 group-hover:border-[#A78BFA]/45 group-hover:bg-[#A78BFA]/15 group-hover:text-[#FAFAFA]">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#FAFAFA] transition-colors duration-300 group-hover:text-[#C4B5FD] sm:text-2xl">
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#A78BFA]/85">
                {project.subtitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                {project.summary}
              </p>
            </div>

            {/* Stack Tags & Inspect Hint */}
            <div className="mt-6 border-t border-white/[0.06] pt-5">
              <div className="flex flex-wrap gap-2">
                {project.tags.slice(0, featured ? 5 : 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA] transition-colors duration-300 group-hover:border-[#A78BFA]/25 group-hover:text-[#FAFAFA]/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </GlowCard>
    </motion.article>
  );
}
