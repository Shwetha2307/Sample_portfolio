import { BrainCircuit, Code2, Radio } from 'lucide-react';
import { CAPABILITIES } from '../data/capabilitiesData';
import { GlowCard } from './ui/GlowCard';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';

const PILLAR_ICONS = [BrainCircuit, Code2, Radio];

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="relative scroll-mt-24 border-t border-white/[0.06] px-6 py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="02"
          eyebrow="Architecture & Capabilities"
          title="Full-spectrum"
          accentWord="engineering"
          description="From training interpretable classifiers and computer vision models to shipping clean web dashboards and IoT telemetry pipelines."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CAPABILITIES.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] || BrainCircuit;
            return (
              <Reveal key={pillar.title} delay={idx * 0.08} className="h-full">
                <GlowCard className="h-full p-7 sm:p-8">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="mb-6 flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#A78BFA]/25 bg-[#A78BFA]/10 text-[#A78BFA]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xs text-[#71717A]">
                          {pillar.index}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                        {pillar.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                        {pillar.description}
                      </p>

                      {/* Clean Monospace Skill Matrix */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {pillar.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg border border-white/[0.07] bg-[#09090B]/80 px-2.5 py-1.5 font-mono text-[11px] text-[#FAFAFA]/80 transition-colors duration-300 group-hover:border-[#A78BFA]/25"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 border-t border-white/[0.06] pt-4">
                      <p className="font-mono text-[11px] leading-relaxed text-[#71717A]">
                        <span className="text-[#A78BFA]">→ </span>
                        {pillar.focus}
                      </p>
                    </div>
                  </div>
                </GlowCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
