import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  ExternalLink,
  Github,
  Layers,
} from 'lucide-react';
import { projects } from '../../data';
import { SectionHeader } from '../ui/SectionHeader';
import { Badge } from '../ui/Badge';

export function Projects() {
  const [activeIdx, setActiveIdx] = useState(0);
  const total = projects.length;

  const prev = () => setActiveIdx((i) => (i - 1 + total) % total);
  const next = () => setActiveIdx((i) => (i + 1) % total);

  const getOffset = (idx: number) => {
    let diff = idx - activeIdx;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="overflow-hidden border-b border-[#E2E8F0] bg-[#FFFFFF] py-12 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div id="projects-heading">
          <SectionHeader
            eyebrow="Selected Projects"
            title="Projects & Case Studies"
            description="Browse the fanned project deck or jump straight to a full case study with problem framing, features, and conceptual architecture."
            align="center"
          />
        </div>

        {/* Mobile / Tablet Single Active Card (no overlap or clipping) */}
        <div className="lg:hidden">
          <AnimatePresence mode="wait">
            {(() => {
              const project = projects[activeIdx];
              return (
                <motion.article
                  key={project.slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="card-surface mx-auto flex w-full max-w-[560px] flex-col overflow-hidden rounded-3xl border border-[#B45309]/60 bg-[#FFFFFF] shadow-xl shadow-slate-900/10"
                >
                  <div className="relative flex min-h-[150px] flex-col justify-between overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-br from-[#FFFFFF] via-[#FFFBF0] to-[#FFFFFF] p-5">
                    <div className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
                    <div
                      className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#FFC107]/25 blur-3xl"
                      aria-hidden="true"
                    />
                    <div className="relative flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[#E2E8F0] bg-[#FFFFFF]/90 px-3 py-1 font-mono text-[11px] font-medium text-[#B45309]">
                        {project.number} / 0{total}
                      </span>
                      <Badge
                        variant={
                          project.status === 'Completed'
                            ? 'forest'
                            : project.status === 'Concept'
                            ? 'warning'
                            : 'default'
                        }
                      >
                        {project.status}
                      </Badge>
                    </div>
                    <div className="relative mt-4 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B45309]">
                          {project.accentLabel}
                        </p>
                        <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#00171F]">
                          {project.title}
                        </h3>
                      </div>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#FFFFFF]/80 text-[#B45309]">
                        <Layers className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-medium text-[#B45309]">{project.category}</p>
                    <p className="mt-2.5 text-sm text-[#5E6472] leading-relaxed">
                      {project.shortDescription}
                    </p>
                    {project.achievement ? (
                      <div className="mt-4 inline-flex items-start gap-2 rounded-xl border border-[#FFC107]/40 bg-[#FFC107]/10 px-3 py-2 text-xs text-[#B45309]">
                        <Award className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{project.achievement}</span>
                      </div>
                    ) : null}
                    <p className="mt-4 font-mono text-[11px] text-[#5E6472]/90">
                      {project.technologies.join(' · ')}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#00171F] px-5 py-2 text-xs font-bold tracking-wide text-[#FFFFFF] transition-colors hover:bg-[#FFC107] hover:text-[#00171F]"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <div className="flex items-center gap-2">
                        {project.liveDemoUrl ? (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-1 text-xs text-[#5E6472] hover:text-[#00171F]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Live</span>
                          </a>
                        ) : null}
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-1 text-xs text-[#5E6472] hover:text-[#00171F]"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Code</span>
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })()}
          </AnimatePresence>
        </div>

        {/* Desktop 3D Fanned Project Card Carousel */}
        <div className="relative mx-auto hidden min-h-[490px] max-w-5xl items-center justify-center lg:flex">
          {projects.map((project, idx) => {
            const offset = getOffset(idx);
            const isCenter = offset === 0;
            const isVisible = Math.abs(offset) <= 1;
            if (!isVisible) return null;

            return (
              <motion.article
                key={project.slug}
                initial={false}
                animate={{
                  x: offset * 280,
                  scale: isCenter ? 1 : 0.86,
                  opacity: isCenter ? 1 : 0.32,
                  rotate: offset * 4,
                  zIndex: isCenter ? 20 : 10,
                }}
                transition={{ type: 'spring', stiffness: 230, damping: 28 }}
                onClick={() => !isCenter && setActiveIdx(idx)}
                className={`card-surface absolute flex w-full max-w-[560px] flex-col overflow-hidden rounded-3xl border shadow-2xl transition-colors ${
                  isCenter
                    ? 'border-[#B45309]/60 bg-[#FFFFFF] shadow-slate-900/10'
                    : 'cursor-pointer border-[#E2E8F0] bg-[#FFFBF0] shadow-slate-900/10 hover:opacity-55'
                }`}
              >
                {/* Top Preview Panel */}
                <div className="relative flex h-44 flex-col justify-between overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-br from-[#FFFFFF] via-[#FFFBF0] to-[#FFFFFF] p-6">
                  <div className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
                  <div
                    className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#FFC107]/25 blur-3xl"
                    aria-hidden="true"
                  />

                  <div className="relative flex items-center justify-between">
                    <span className="rounded-full border border-[#E2E8F0] bg-[#FFFFFF]/90 px-3 py-1 font-mono text-[11px] font-medium text-[#B45309]">
                      {project.number} / 0{total}
                    </span>
                    <Badge
                      variant={
                        project.status === 'Completed'
                          ? 'forest'
                          : project.status === 'Concept'
                          ? 'warning'
                          : 'default'
                      }
                    >
                      {project.status}
                    </Badge>
                  </div>

                  <div className="relative flex items-end justify-between">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B45309]">
                        {project.accentLabel}
                      </p>
                      <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#00171F] sm:text-3xl">
                        {project.title}
                      </h3>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#FFFFFF]/80 text-[#B45309]">
                      <Layers className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#B45309]">{project.category}</span>
                  </div>

                  <p className="mt-3 text-sm text-[#5E6472] leading-relaxed">
                    {project.shortDescription}
                  </p>

                  {project.achievement ? (
                    <div className="mt-4 inline-flex items-start gap-2 rounded-xl border border-[#FFC107]/40 bg-[#FFC107]/10 px-3 py-2 text-xs text-[#B45309]">
                      <Award className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{project.achievement}</span>
                    </div>
                  ) : null}

                  <p className="mt-4 font-mono text-[11px] text-[#5E6472]/90">
                    {project.technologies.join(' · ')}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#00171F] px-5 py-2 text-xs font-bold tracking-wide text-[#FFFFFF] transition-colors hover:bg-[#FFC107] hover:text-[#00171F]"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    <div className="flex items-center gap-2">
                      {project.liveDemoUrl ? (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1 text-xs text-[#5E6472] hover:text-[#00171F]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Live</span>
                        </a>
                      ) : null}
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1 text-xs text-[#5E6472] hover:text-[#00171F]"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Code</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Segmented Quick-Switcher Pill Bar */}
        <div className="mt-7 flex flex-col items-center gap-4 sm:mt-8">
          <div className="flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-[#E2E8F0] bg-[#FFFBF0] p-1.5 sm:gap-2 sm:rounded-full">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous project"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#5E6472] transition-colors hover:bg-[#FFFFFF] hover:text-[#00171F] sm:h-9 sm:w-9"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            {projects.map((p, idx) => {
              const selected = idx === activeIdx;
              const shortName = p.title.split(' / ')[0];
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={selected}
                  className={`min-h-[36px] rounded-full px-3 py-1.5 font-mono text-[11px] transition-colors sm:px-3.5 sm:py-2 sm:text-xs ${
                    selected
                      ? 'bg-[#FFC107] font-semibold text-[#00171F]'
                      : 'text-[#5E6472] hover:text-[#00171F]'
                  }`}
                >
                  {p.number} <span className="hidden sm:inline">{shortName}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={next}
              aria-label="Next project"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#5E6472] transition-colors hover:bg-[#FFFFFF] hover:text-[#00171F] sm:h-9 sm:w-9"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="h-[2px] w-48 overflow-hidden rounded-full bg-[#E2E8F0]">
            <motion.div
              className="h-full bg-[#B45309]"
              animate={{ width: `${((activeIdx + 1) / total) * 100}%` }}
              transition={{ duration: 0.35 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
