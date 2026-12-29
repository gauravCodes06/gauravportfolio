import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  User,
} from 'lucide-react';
import { profile } from '../../data';

interface HeroProps {
  onExploreClick: () => void;
  onContactClick: () => void;
  onGithubClick: () => void;
  onResumeClick: () => void;
}

export function Hero({
  onExploreClick,
  onContactClick,
  onGithubClick,
  onResumeClick,
}: HeroProps) {
  const scrollToContact = () => {
    onContactClick();
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative isolate flex items-center overflow-hidden border-b border-[#E2E8F0] bg-[#FFFFFF] lg:min-h-[calc(100svh-68px)]"
    >
      {/* Subtle warm radial glow on mobile only (desktop untouched) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_top,rgba(255,193,7,0.14),transparent_70%)] lg:hidden"
        aria-hidden="true"
      />

      {/* Right half seamless full-bleed portrait layer — DESKTOP ONLY (unchanged) */}
      <motion.div
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] lg:block"
        aria-hidden="true"
      >
        <div className="relative h-full w-full overflow-hidden bg-[#FFFBF0]">
          {profile.photoUrl ? (
            <img
              src={profile.photoUrl}
              alt=""
              className="h-full w-full object-cover object-center opacity-90"
            />
          ) : (
            <div className="bg-grid-subtle flex h-full w-full flex-col items-center justify-center opacity-100">
              <div className="relative flex flex-col items-center px-8 text-center">
                <div className="ambient-orb absolute -inset-16 rounded-full bg-[#FFC107]/25 blur-[100px]" />
                <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-[#E2E8F0] bg-[#FFFFFF]/85 shadow-2xl">
                  <User className="h-12 w-12 text-[#B45309]/85" />
                </div>
                <p className="relative mt-6 font-mono text-3xl font-semibold tracking-tight text-[#00171F]/90">
                  GM
                </p>
                <p className="relative mt-2 font-mono text-[11px] uppercase tracking-[0.26em] text-[#B45309]">
                  Portrait Slot · Monochrome Ready
                </p>
                <p className="relative mt-3 max-w-[260px] text-xs text-[#5E6472] leading-relaxed">
                  Drop your photo at{' '}
                  <code className="font-mono text-[#00171F]">public/images/</code> and set{' '}
                  <code className="font-mono text-[#00171F]">photoUrl</code> in{' '}
                  <code className="font-mono text-[#00171F]">src/data/profile.ts</code>.
                </p>
              </div>
            </div>
          )}
          {/* Horizontal gradient feather into left ground */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF]/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF] via-transparent to-[#FFFFFF]/40" />
        </div>
      </motion.div>

      {/* Left editorial stack — mobile gets crisp framed avatar + balanced spacing; desktop unchanged */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[540px] text-center lg:mx-0 lg:text-left">
          {/* Mobile-only crisp framed profile photo */}
          {profile.photoUrl ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mb-6 h-28 w-28 overflow-hidden rounded-full border-[3px] border-[#FFC107] bg-[#FFFBF0] shadow-lg shadow-slate-900/10 sm:h-32 sm:w-32 lg:hidden"
            >
              <img
                src={profile.photoUrl}
                alt={`Portrait of ${profile.name}`}
                className="h-full w-full object-cover object-top"
              />
            </motion.div>
          ) : null}

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#B45309] sm:text-xs"
          >
            Software Developer · Pune, India
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-[#00171F] sm:text-5xl lg:mt-4 lg:text-[3.75rem] leading-[1.06]"
          >
            Gaurav Mali
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mt-2.5 text-base font-medium tracking-[-0.01em] text-[#00171F]/80 sm:text-xl lg:mt-3"
          >
            Building Ideas. Engineering Possibilities.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mx-auto mt-5 max-w-[48ch] text-[14px] text-[#5E6472] leading-[1.7] sm:text-base lg:mx-0 lg:mt-6 lg:text-[15px]"
          >
            {profile.heroSummary}
          </motion.p>

          {/* Clean Action Hierarchy — balanced grid on mobile, inline row on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:mt-9 lg:justify-start lg:gap-4"
          >
            <motion.button
              type="button"
              onClick={onExploreClick}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#00171F] px-6 py-2.5 text-sm font-medium text-[#FFFFFF] shadow-sm transition-colors hover:bg-[#0B2D3A] sm:min-h-[46px] sm:w-auto"
            >
              <span>Explore Work</span>
              <ArrowRight
                className="h-4 w-4 text-[#FFC107] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </motion.button>

            <motion.button
              type="button"
              onClick={scrollToContact}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-[#CBD5E1] bg-[#FFFFFF] px-6 py-2.5 text-sm font-medium text-[#00171F] transition-colors hover:border-[#00171F] sm:min-h-[46px] sm:w-auto"
            >
              Get in Touch
            </motion.button>

            <button
              type="button"
              onClick={onResumeClick}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 px-2 text-sm font-medium text-[#5E6472] underline-offset-4 transition-colors hover:text-[#00171F] hover:underline"
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
              <span>Resume</span>
            </button>
          </motion.div>

          {/* Minimalist Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.32 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-6 border-t border-[#E2E8F0] pt-5 text-sm text-[#5E6472] lg:mt-10 lg:justify-start lg:pt-6"
            aria-label="Social links"
          >
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00171F]"
            >
              <Linkedin className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            {profile.githubUrl ? (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00171F]"
              >
                <Github className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onGithubClick}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00171F]"
              >
                <Github className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                <span>GitHub</span>
              </button>
            )}

            {profile.emailConfigured ? (
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00171F]"
              >
                <Mail className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                <span>Email</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#00171F]"
              >
                <Mail className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                <span>Email</span>
              </button>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
