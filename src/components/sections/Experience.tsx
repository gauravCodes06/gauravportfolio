import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { timelineEntries } from '../../data';
import { Badge } from '../ui/Badge';

export function Experience() {
  const [filter, setFilter] = useState<'experience' | 'education'>('experience');

  const expCount = timelineEntries.filter((e) => e.type === 'experience').length;
  const eduCount = timelineEntries.filter((e) => e.type === 'education').length;
  const items = timelineEntries.filter((e) => e.type === filter);
  const isSingle = items.length === 1;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="flex min-h-[calc(100svh-112px)] items-center border-b border-[#E2E8F0] bg-[#FFFBF0] py-14 sm:py-20 lg:min-h-[calc(100svh-68px)] lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header + Segmented Experience/Education Toggle */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#B45309] sm:text-sm">
              Career &amp; Academic Path
            </p>
            <h2
              id="experience-heading"
              className="mt-3 text-4xl font-bold tracking-tight text-[#00171F] sm:text-5xl leading-[1.08]"
            >
              Experience &amp; Education
            </h2>
            <p className="mt-3 text-base text-[#5E6472] leading-relaxed sm:text-lg">
              Verified academic background and industry internship experience.
            </p>
          </div>

          <div
            className="inline-flex w-full max-w-sm items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] p-1.5 shadow-xs sm:w-fit sm:max-w-none"
            role="group"
            aria-label="Filter timeline"
          >
            <button
              type="button"
              onClick={() => setFilter('experience')}
              aria-pressed={filter === 'experience'}
              className={`inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors sm:flex-none sm:px-6 ${
                filter === 'experience'
                  ? 'bg-[#FFC107] text-[#00171F]'
                  : 'text-[#5E6472] hover:text-[#00171F]'
              }`}
            >
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              <span>Experience</span>
              <span className="font-mono text-xs opacity-80">0{expCount}</span>
            </button>
            <button
              type="button"
              onClick={() => setFilter('education')}
              aria-pressed={filter === 'education'}
              className={`inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors sm:flex-none sm:px-6 ${
                filter === 'education'
                  ? 'bg-[#FFC107] text-[#00171F]'
                  : 'text-[#5E6472] hover:text-[#00171F]'
              }`}
            >
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Education</span>
              <span className="font-mono text-xs opacity-80">0{eduCount}</span>
            </button>
          </div>
        </div>

        {/* Single-Entry Full-Width Showcase (no empty half-screen gap) */}
        {isSingle ? (
          <div className="mx-auto max-w-5xl">
            {items.map((entry) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="card-surface rounded-3xl border border-[#E2E8F0] bg-[#FFFFFF] p-7 shadow-xl shadow-slate-900/6 transition-colors hover:border-[#FFC107] sm:p-10 lg:p-12"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFC107] text-[#00171F] shadow-sm">
                      <Briefcase className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
                        01 / 01 · Verified
                      </span>
                      <p className="text-xs text-[#5E6472]">Onsite Industrial Training</p>
                    </div>
                  </div>
                  <Badge variant="forest">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{entry.period}</span>
                  </Badge>
                </div>

                <h3 className="mt-7 text-2xl font-bold tracking-tight text-[#00171F] sm:text-3xl lg:text-4xl">
                  {entry.organization}
                </h3>
                <p className="mt-2 text-lg font-semibold text-[#B45309] sm:text-xl">
                  {entry.title}
                </p>

                {entry.location ? (
                  <p className="mt-3 inline-flex items-center gap-2 text-sm text-[#5E6472] sm:text-base">
                    <MapPin className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                    <span>{entry.location}</span>
                  </p>
                ) : null}

                <p className="mt-6 max-w-3xl text-base text-[#5E6472] leading-[1.8] sm:text-lg">
                  {entry.summary}
                </p>
              </motion.article>
            ))}
          </div>
        ) : (
          /* Multi-Entry Alternating Winding Timeline */
          <div className="relative mx-auto max-w-6xl">
            {/* Desktop curved SVG spine */}
            <svg
              className="pointer-events-none absolute inset-y-0 left-1/2 hidden h-full w-24 -translate-x-1/2 md:block"
              viewBox="0 0 100 400"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M50,0 C85,100 15,200 50,300 C70,350 40,380 50,400"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
            </svg>

            {/* Mobile straight spine */}
            <div
              className="pointer-events-none absolute bottom-2 left-5 top-2 w-px border-l border-dashed border-[#E2E8F0] md:hidden"
              aria-hidden="true"
            />

            <div className="space-y-10">
              {items.map((entry, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className={`relative grid items-center gap-6 md:grid-cols-2 ${
                      isLeft ? '' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Numbered Center Node */}
                    <div className="absolute left-0 top-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#FFC107] bg-[#FFFFFF] font-mono text-xs font-bold text-[#B45309] shadow-lg md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
                      0{idx + 1}
                    </div>

                    {/* Card Column */}
                    <div
                      className={`pl-14 md:pl-0 ${
                        isLeft ? 'md:col-start-1 md:pr-12' : 'md:col-start-2 md:pl-12'
                      }`}
                    >
                      <article
                        className={`card-surface rounded-3xl border border-[#E2E8F0] bg-[#FFFFFF] p-7 shadow-xl shadow-slate-900/5 transition-all duration-300 hover:rotate-0 hover:border-[#FFC107] sm:p-8 ${
                          isLeft ? 'md:-rotate-[0.4deg]' : 'md:rotate-[0.4deg]'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-[#B45309]">
                            0{idx + 1} / 0{items.length} · Verified
                          </span>
                          <span className="font-mono text-xs text-[#5E6472]">
                            {entry.period}
                          </span>
                        </div>

                        <h3 className="mt-4 text-xl font-bold text-[#00171F] sm:text-2xl">
                          {entry.organization}
                        </h3>
                        <p className="mt-1.5 text-base font-medium text-[#B45309]">
                          {entry.title}
                        </p>

                        {entry.location ? (
                          <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-[#5E6472]">
                            <MapPin className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                            <span>{entry.location}</span>
                          </p>
                        ) : null}

                        <p className="mt-4 text-sm text-[#5E6472] leading-relaxed sm:text-base">
                          {entry.summary}
                        </p>
                      </article>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
