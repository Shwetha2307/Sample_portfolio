import { Reveal } from './Reveal';

export function SectionHeader({ index, eyebrow, title, accentWord, description }) {
  return (
    <Reveal className="mb-12 md:mb-16 max-w-2xl">
      <div className="mb-4 flex items-center gap-3">
        <span className="font-mono text-xs tracking-[0.14em] text-[#A78BFA]">
          {index}
        </span>
        <span className="h-px w-8 bg-white/15" />
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-4xl md:text-[2.75rem] leading-[1.08]">
        {title}{' '}
        {accentWord ? (
          <span className="font-serif italic font-normal text-[#C4B5FD]">
            {accentWord}
          </span>
        ) : null}
      </h2>

      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-[1.05rem]">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
