import { Code2, Compass, Sparkles, Users } from 'lucide-react';
import { profile } from '../../data';
import { Reveal } from '../ui/Reveal';
import { Badge } from '../ui/Badge';

const pillars = [
  {
    icon: Code2,
    number: '01',
    title: 'Software Engineering',
    description:
      'Structuring maintainable web, backend, and Android applications around clear architecture.',
  },
  {
    icon: Sparkles,
    number: '02',
    title: 'Applied AI',
    description:
      'Exploring RAG pipelines, document intelligence, and practical AI-assisted workflows.',
  },
  {
    icon: Users,
    number: '03',
    title: 'Team Collaboration',
    description:
      'Delivering prototypes under hackathon deadlines and participating in tech communities.',
  },
  {
    icon: Compass,
    number: '04',
    title: 'Problem Solving',
    description:
      'Starting from real-world bottlenecks across education, finance, services, and agriculture.',
  },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#E2E8F0] bg-[#FFFBF0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Editorial Split */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Narrative */}
          <Reveal className="lg:col-span-5">
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#B45309]">
              <span className="h-px w-6 bg-[#FFC107]" aria-hidden="true" />
              <span>Who Am I?</span>
            </div>

            <h2
              id="about-heading"
              className="text-3xl font-bold tracking-tight text-[#00171F] sm:text-4xl lg:text-[2.75rem] leading-[1.1]"
            >
              Building practical{' '}
              <span className="relative inline-block">
                <span>technology</span>
                <span
                  className="absolute bottom-0.5 left-0 right-0 h-[4px] rounded-full bg-[#FFC107]"
                  aria-hidden="true"
                />
              </span>{' '}
              that solves real problems.
            </h2>

            <div className="mt-6 space-y-4 text-sm text-[#5E6472] leading-relaxed sm:text-base">
              {profile.aboutParagraphs.slice(0, 2).map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Interests Pill Cloud */}
            <div className="mt-8 border-t border-[#E2E8F0] pt-6">
              <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B45309]">
                Core Focus Areas
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#00171F] shadow-xs"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right 2x2 Tactile Focus Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 0.06}>
                  <div className="card-surface group flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFC107] hover:shadow-md">
                    <div>
                      <div className="mb-5 flex items-center justify-between">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#00171F] text-[#FFC107] transition-colors group-hover:bg-[#FFC107] group-hover:text-[#00171F]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#5E6472]/70">
                          {pillar.number}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#00171F]">{pillar.title}</h3>
                      <p className="mt-2 text-sm text-[#5E6472] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Connected Developer Journey Stepper */}
        <Reveal delay={0.12} className="mt-20 border-t border-[#E2E8F0] pt-14">
          <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#B45309]">
                Developer Journey
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#00171F]">
                Academic &amp; Builder Progression
              </h3>
            </div>
            <p className="text-xs text-[#5E6472]">
              Editable milestones in <code className="font-mono text-[#00171F]">src/data/profile.ts</code>
            </p>
          </div>

          <div className="relative">
            {/* Desktop horizontal dashed rail */}
            <div
              className="pointer-events-none absolute left-8 right-8 top-5 hidden border-t-2 border-dashed border-[#FFC107]/60 lg:block"
              aria-hidden="true"
            />
            {/* Mobile vertical dashed rail */}
            <div
              className="pointer-events-none absolute bottom-4 left-5 top-4 w-px border-l-2 border-dashed border-[#FFC107]/60 lg:hidden"
              aria-hidden="true"
            />

            <div className="grid gap-6 lg:grid-cols-4">
              {profile.journey.map((step, idx) => (
                <div key={step.title} className="relative flex gap-4 lg:flex-col lg:gap-4">
                  {/* Node circle */}
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#FFC107] bg-[#00171F] font-mono text-xs font-bold text-[#FFC107] shadow-sm">
                    0{idx + 1}
                  </div>

                  {/* Step Card */}
                  <div className="card-surface flex-1 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-xs transition-colors hover:border-[#FFC107]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#FFF6DC] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#B45309]">
                        {step.period}
                      </span>
                      {step.status === 'placeholder' ? (
                        <Badge variant="warning">Editable</Badge>
                      ) : null}
                    </div>
                    <h4 className="mt-3 text-sm font-bold text-[#00171F]">{step.title}</h4>
                    <p className="mt-2 text-xs text-[#5E6472] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
