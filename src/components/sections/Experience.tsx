import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { timelineEntries } from '../../data';
import { Badge } from '../ui/Badge';

export function Experience() {
  const [filter, setFilter] = useState<'experience' | 'education'>('experience');

  const expCount = timelineEntries.filter((e) => e.type === 'experience').length;
  const eduCount = timelineEntries.filter((e) => e.type === 'education').length;
  const items = timelineEntries.filter((e) => e.type === filter);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[#E2E8F0] bg-[#FFFBF0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header + Segmented Experience/Education Toggle */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#B45309]">
              Career &amp; Academic Path
            </p>
            <h2
              id="experience-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#00171F] sm:text-4xl lg:text-5xl leading-[1.1]"
            >
              Experience &amp; Education
            </h2>
            <p className="mt-3 text-sm text-[#5E6472] leading-relaxed sm:text-base">
              Verified timeline slots with missing titles, dates, and qualifications clearly
              marked as editable placeholders in <code className="font-mono text-xs text-[#00171F]">src/data/experience.ts</code>.
            </p>
          </div>

          <div
            className="inline-flex w-full max-w-xs items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] p-1 sm:w-fit sm:max-w-none"
            role="group"
            aria-label="Filter timeline"
          >
            <button
              type="button"
              onClick={() => setFilter('experience')}
              aria-pressed={filter === 'experience'}
              className={`inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:min-h-[40px] sm:flex-none sm:gap-2 sm:px-5 ${
                filter === 'experience'
                  ? 'bg-[#FFC107] text-[#00171F]'
                  : 'text-[#5E6472] hover:text-[#00171F]'
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Experience</span>
              <span className="font-mono text-[11px] opacity-80">0{expCount}</span>
            </button>
            <button
              type="button"
              onClick={() => setFilter('education')}
              aria-pressed={filter === 'education'}
              className={`inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:min-h-[40px] sm:flex-none sm:gap-2 sm:px-5 ${
                filter === 'education'
                  ? 'bg-[#FFC107] text-[#00171F]'
                  : 'text-[#5E6472] hover:text-[#00171F]'
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Education</span>
              <span className="font-mono text-[11px] opacity-80">0{eduCount}</span>
            </button>
          </div>
        </div>

        {/* Winding Dashed SVG Spine + Alternating Cards */}
        <div className="relative mx-auto max-w-5xl">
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
                  <div className="absolute left-0 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#B45309]/70 bg-[#FFFFFF] font-mono text-xs font-bold text-[#B45309] shadow-lg md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
                    0{idx + 1}
                  </div>

                  {/* Card Column */}
                  <div
                    className={`pl-14 md:pl-0 ${
                      isLeft ? 'md:col-start-1 md:pr-10' : 'md:col-start-2 md:pl-10'
                    }`}
                  >
                    <article
                      className={`card-surface rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xl shadow-slate-900/5 transition-all duration-300 hover:rotate-0 hover:border-[#B45309]/60 ${
                        isLeft ? 'md:-rotate-[0.6deg]' : 'md:rotate-[0.6deg]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs text-[#B45309]">
                          0{idx + 1} / 0{items.length} ·{' '}
                          {entry.verificationStatus === 'placeholder' ? 'Editable' : 'Reported'}
                        </span>
                        <span className="font-mono text-[11px] text-[#5E6472]">
                          {entry.period}
                        </span>
                      </div>

                      <h3 className="mt-3 text-xl font-bold text-[#00171F]">
                        {entry.organization}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#B45309]">{entry.title}</p>

                      {entry.location ? (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#5E6472]">
                          <MapPin className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
                          <span>{entry.location}</span>
                        </p>
                      ) : null}

                      <p className="mt-3 text-sm text-[#5E6472] leading-relaxed">
                        {entry.summary}
                      </p>

                      {entry.editableFields && entry.editableFields.length > 0 ? (
                        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E2E8F0] pt-3">
                          <Badge variant="warning">Editable</Badge>
                          <span className="font-mono text-[11px] text-[#5E6472]">
                            {entry.editableFields.join(' · ')}
                          </span>
                        </div>
                      ) : null}
                    </article>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
