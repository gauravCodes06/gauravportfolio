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
      className="relative isolate flex min-h-[calc(100svh-112px)] items-center overflow-hidden border-b border-[#E2E8F0] bg-[#FFFFFF] lg:min-h-[calc(100svh-68px)]"
    >
      {/* Subtle warm radial glow on mobile/tablet only (desktop untouched) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(255,193,7,0.18),transparent_70%)] lg:hidden"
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

      {/* Left editorial stack — mobile/tablet extra-large full-screen; desktop unchanged */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-12 sm:px-10 sm:py-16 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[780px] text-center lg:mx-0 lg:max-w-[540px] lg:text-left">
          {/* Mobile/tablet-only extra-large crisp framed profile photo */}
          {profile.photoUrl ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mb-8 h-52 w-52 overflow-hidden rounded-full border-4 border-[#FFC107] bg-[#FFFBF0] shadow-xl shadow-slate-900/12 ring-[10px] ring-[#FFC107]/15 sm:mb-9 sm:h-64 sm:w-64 lg:hidden"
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
            className="font-mono text-sm font-semibold uppercase tracking-[0.22em] text-[#B45309] sm:text-base lg:text-xs lg:font-medium lg:tracking-[0.2em]"
          >
            Software Developer · Pune, India
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-6xl font-bold tracking-[-0.03em] text-[#00171F] sm:text-7xl lg:mt-4 lg:text-[3.75rem] lg:font-semibold leading-[1.04]"
          >
            Gaurav Mali
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mt-4 text-xl font-medium tracking-[-0.01em] text-[#00171F]/85 sm:text-3xl lg:mt-3 lg:text-xl lg:text-[#00171F]/80"
          >
            Building Ideas. Engineering Possibilities.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mx-auto mt-6 max-w-[56ch] text-lg text-[#5E6472] leading-[1.75] sm:text-xl lg:mx-0 lg:max-w-[48ch] lg:text-[15px] lg:leading-[1.7]"
          >
            {profile.heroSummary}
          </motion.p>

          {/* Clean Action Hierarchy — bold extra-large buttons on mobile/tablet, compact on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5 lg:mt-9 lg:justify-start lg:gap-4"
          >
            <motion.button
              type="button"
              onClick={onExploreClick}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className="group inline-flex min-h-[58px] w-full items-center justify-center gap-2.5 rounded-full bg-[#00171F] px-9 py-4 text-base font-semibold text-[#FFFFFF] shadow-md transition-colors hover:bg-[#0B2D3A] sm:w-auto sm:text-lg lg:min-h-[46px] lg:gap-2 lg:px-6 lg:py-2.5 lg:text-sm lg:font-medium lg:shadow-sm"
            >
              <span>Explore Work</span>
              <ArrowRight
                className="h-5 w-5 text-[#FFC107] transition-transform group-hover:translate-x-0.5 lg:h-4 lg:w-4"
                aria-hidden="true"
              />
            </motion.button>

            <motion.button
              type="button"
              onClick={scrollToContact}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className="inline-flex min-h-[58px] w-full items-center justify-center rounded-full border-2 border-[#CBD5E1] bg-[#FFFFFF] px-9 py-4 text-base font-semibold text-[#00171F] transition-colors hover:border-[#00171F] sm:w-auto sm:text-lg lg:min-h-[46px] lg:border lg:px-6 lg:py-2.5 lg:text-sm lg:font-medium"
            >
              Get in Touch
            </motion.button>

            <button
              type="button"
              onClick={onResumeClick}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 px-3 text-base font-semibold text-[#5E6472] underline-offset-4 transition-colors hover:text-[#00171F] hover:underline sm:text-lg lg:min-h-[44px] lg:gap-1.5 lg:px-2 lg:text-sm lg:font-medium"
            >
              <ArrowDown className="h-5 w-5 text-[#B45309] lg:h-3.5 lg:w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </button>
          </motion.div>

          {/* Social Links — larger and easier to tap on mobile/tablet */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.32 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-9 border-t border-[#E2E8F0] pt-7 text-base text-[#5E6472] sm:text-lg lg:mt-10 lg:justify-start lg:gap-6 lg:pt-6 lg:text-sm"
            aria-label="Social links"
          >
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[#00171F] lg:gap-1.5 lg:font-normal"
            >
              <Linkedin className="h-5 w-5 text-[#B45309] lg:h-4 lg:w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            {profile.githubUrl ? (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[#00171F] lg:gap-1.5 lg:font-normal"
              >
                <Github className="h-5 w-5 text-[#B45309] lg:h-4 lg:w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onGithubClick}
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[#00171F] lg:gap-1.5 lg:font-normal"
              >
                <Github className="h-5 w-5 text-[#B45309] lg:h-4 lg:w-4" aria-hidden="true" />
                <span>GitHub</span>
              </button>
            )}

            {profile.emailConfigured ? (
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[#00171F] lg:gap-1.5 lg:font-normal"
              >
                <Mail className="h-5 w-5 text-[#B45309] lg:h-4 lg:w-4" aria-hidden="true" />
                <span>Email</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[#00171F] lg:gap-1.5 lg:font-normal"
              >
                <Mail className="h-5 w-5 text-[#B45309] lg:h-4 lg:w-4" aria-hidden="true" />
                <span>Email</span>
              </button>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
