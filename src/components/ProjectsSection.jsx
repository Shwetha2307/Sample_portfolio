import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projectsData';
import { EASE_OUT_EXPO } from '../utils/motion';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { SectionHeader } from './ui/SectionHeader';

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="work" className="relative scroll-mt-24 px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="01"
            eyebrow="Selected Work"
            title="Applied AI &"
            accentWord="engineered systems"
            description="Five end-to-end systems spanning household IoT safety, industrial carbon intelligence, operator situational awareness, computer vision traffic control, and predictive analytics."
          />

          {/* Interactive Category Filter */}
          <div className="mb-12 flex flex-wrap items-center gap-1.5 lg:mb-16">
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'text-[#FAFAFA]'
                      : 'text-[#71717A] hover:text-[#A1A1AA]'
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0 rounded-full border border-[#A78BFA]/40 bg-[#A78BFA]/15"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Project Grid */}
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={activeCategory === 'All' && project.featured}
              onSelect={setSelectedProject}
            />
          ))}
        </motion.div>
      </div>

      {/* Case-Study Inspection Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
