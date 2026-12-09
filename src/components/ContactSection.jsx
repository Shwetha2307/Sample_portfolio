import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';
import { Button } from './ui/Button';
import { Reveal } from './ui/Reveal';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PORTFOLIO.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 border-t border-white/[0.06] px-6 py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111114]/90 p-8 sm:p-12 lg:p-16">
            {/* Subtle soft-violet backdrop glow inside CTA container */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-[110px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(167, 139, 250, 0.22), transparent 70%)',
              }}
            />

            <div className="relative z-10 max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#A78BFA]/25 bg-[#A78BFA]/10 px-3.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFA]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E9D5FF]">
                  {PORTFOLIO.availability}
                </span>
              </div>

              <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#FAFAFA] sm:text-5xl">
                Let&apos;s build something{' '}
                <span className="font-serif italic font-normal text-[#C4B5FD]">
                  intelligent
                </span>{' '}
                together.
              </h2>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA]">
                Whether you&apos;re hiring for AI/ML or software engineering roles, collaborating on research prototypes, or exploring smart IoT and computer vision systems—I&apos;d love to connect.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button
                  href={`mailto:${PORTFOLIO.email}`}
                  variant="primary"
                  className="px-6 py-3"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send an Email</span>
                </Button>

                <Button
                  onClick={handleCopyEmail}
                  variant="secondary"
                  className="px-5 py-3"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#A78BFA]" />
                      <span className="text-[#E9D5FF]">Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#A78BFA]" />
                      <span>Copy {PORTFOLIO.email}</span>
                    </>
                  )}
                </Button>
              </div>

              {/* Direct Social Channels */}
              <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
                {PORTFOLIO.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={social.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                    className="group flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#09090B]/60 px-4 py-3 transition-all duration-300 hover:border-[#A78BFA]/40 hover:bg-[#A78BFA]/[0.06]"
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                        {social.label}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#FAFAFA] transition-colors group-hover:text-[#C4B5FD]">
                        {social.handle}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#71717A] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A78BFA]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
