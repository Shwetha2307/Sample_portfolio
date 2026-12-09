import { PORTFOLIO } from '../data/portfolioData';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';

export function AboutSection() {
  const { about } = PORTFOLIO;

  return (
    <section
      id="about"
      className="relative scroll-mt-24 border-t border-white/[0.06] px-6 py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="04"
          eyebrow="Philosophy & Approach"
          title="Building with"
          accentWord="clarity & purpose"
        />

        {/* Text-led 12-column editorial layout (zero avatar/photo) */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <blockquote className="font-serif text-3xl italic leading-[1.22] tracking-[-0.01em] text-[#FAFAFA] sm:text-4xl">
              &ldquo;{about.statement}&rdquo;
            </blockquote>
            <div className="mt-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#A78BFA]/60" />
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#A78BFA]">
                {PORTFOLIO.name}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-5 lg:col-span-7">
            {about.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-[1.8] text-[#A1A1AA]"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>

        {/* 3 Engineering Principles Strip */}
        <div className="mt-16 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-12 md:grid-cols-3">
          {about.principles.map((principle, idx) => (
            <Reveal key={principle.index} delay={idx * 0.08}>
              <div className="space-y-2.5">
                <span className="font-mono text-xs text-[#A78BFA]">
                  {principle.index}
                </span>
                <h3 className="font-display text-lg font-medium text-[#FAFAFA]">
                  {principle.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  {principle.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
