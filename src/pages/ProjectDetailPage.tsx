import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ExternalLink,
  Github,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import { getProjectBySlug, projects } from '../data';
import { Badge } from '../components/ui/Badge';
import { ArchitectureDiagram } from '../components/ui/ArchitectureDiagram';
import { Reveal } from '../components/ui/Reveal';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const screenshots = project?.screenshots ?? [];

  useEffect(() => {
    setLightboxIdx(null);
  }, [slug]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) => (i === null ? null : (i - 1 + screenshots.length) % screenshots.length));
      }
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % screenshots.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, screenshots.length]);

  if (!project) {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-5 py-24 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#B45309]">404</p>
        <h1 className="mt-3 text-3xl font-semibold text-[#00171F]">Project not found</h1>
        <p className="mt-3 max-w-md text-sm text-[#5E6472]">
          The requested case study does not exist or may have been moved.
        </p>
        <Link
          to="/#projects"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FFC107] px-6 py-2.5 text-sm font-medium text-[#00171F]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
      </main>
    );
  }

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIdx + 1) % projects.length];

  return (
    <main id="main-content" className="bg-[#FFFFFF] pb-24 pt-10 sm:pt-14">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        {/* Back link */}
        <Link
          to="/#projects"
          className="mb-8 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#B45309] transition-colors hover:text-[#00171F]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to All Projects</span>
        </Link>

        {/* Case Study Header */}
        <header className="border-b border-[#E2E8F0] pb-10">
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B45309]">
              Case Study {project.number}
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
            <Badge variant="subtle">{project.accentLabel}</Badge>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-[#00171F] sm:text-5xl leading-[1.1]">
            {project.title}
          </h1>
          <p className="mt-3 text-sm font-medium text-[#B45309]">{project.category}</p>
          <p className="mt-5 max-w-3xl text-base text-[#5E6472] leading-relaxed sm:text-lg">
            {project.overview}
          </p>

          {project.achievement ? (
            <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[#FFC107]/45 bg-[#FFC107]/12 px-4 py-2.5 text-sm text-[#B45309]">
              <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{project.achievement}</span>
            </div>
          ) : null}

          {project.verificationNote ? (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#F59E0B]/55 bg-[#FEF3C7]/25 px-4 py-3 text-xs text-[#92400E]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{project.verificationNote}</span>
            </div>
          ) : null}

          {/* Links row (only render verified links) */}
          {project.githubUrl || project.liveDemoUrl ? (
            <div className="mt-7 flex flex-wrap gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-5 py-2 text-sm font-medium text-[#00171F] transition-colors hover:border-[#FFC107]"
                >
                  <Github className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                  <span>GitHub Repository</span>
                </a>
              ) : null}

              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FFC107] px-5 py-2 text-sm font-medium text-[#00171F] transition-colors hover:bg-[#E5AD06]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Live Demonstration</span>
                </a>
              ) : null}
            </div>
          ) : null}
        </header>

        {/* Case Study Content */}
        <div className="mt-12 space-y-12">
          {/* Problem & Solution */}
          <Reveal className="grid gap-6 md:grid-cols-2">
            <section className="card-surface rounded-2xl border border-[#E2E8F0] bg-[#FFFBF0] p-6 sm:p-7">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
                02 · Problem Statement
              </h2>
              <p className="mt-3 text-sm text-[#5E6472] leading-relaxed sm:text-[15px]">
                {project.problemStatement}
              </p>
            </section>

            <section className="card-surface rounded-2xl border border-[#E2E8F0] bg-[#FFFBF0] p-6 sm:p-7">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
                03 · Proposed Solution
              </h2>
              <p className="mt-3 text-sm text-[#5E6472] leading-relaxed sm:text-[15px]">
                {project.proposedSolution}
              </p>
            </section>
          </Reveal>

          {/* Optional Modules (e.g., Farm2Value) */}
          {project.modules && project.modules.length > 0 ? (
            <Reveal>
              <h2 className="mb-5 text-xl font-semibold text-[#00171F]">Platform Modules</h2>
              <div className="grid gap-5 md:grid-cols-2">
                {project.modules.map((mod) => (
                  <div
                    key={mod.name}
                    className="card-surface rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6"
                  >
                    <h3 className="text-base font-semibold text-[#00171F]">{mod.name}</h3>
                    <p className="mt-1.5 text-sm text-[#5E6472]">{mod.description}</p>
                    <ul className="mt-4 space-y-1.5 text-xs text-[#5E6472]">
                      {mod.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B45309]" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          ) : null}

          {/* Main Features & Stack */}
          <Reveal className="grid gap-6 md:grid-cols-12">
            <section className="card-surface rounded-2xl border border-[#E2E8F0] bg-[#FFFBF0] p-6 sm:p-7 md:col-span-7">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
                04 · Main Features
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#5E6472]">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="card-surface rounded-2xl border border-[#E2E8F0] bg-[#FFFBF0] p-6 sm:p-7 md:col-span-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
                05 · Technology Stack
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 font-mono text-xs text-[#00171F]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {project.statusNote ? (
                <p className="mt-5 border-t border-[#E2E8F0] pt-4 text-xs text-[#5E6472] leading-relaxed">
                  {project.statusNote}
                </p>
              ) : null}
            </section>
          </Reveal>

          {/* Architecture Diagram */}
          <Reveal>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
              06 · Architecture Diagram
            </h2>
            <ArchitectureDiagram layers={project.architectureLayers} title={project.title} />
          </Reveal>

          {/* Development Process & Contribution */}
          <Reveal className="grid gap-6 md:grid-cols-2">
            <section className="card-surface rounded-2xl border border-[#E2E8F0] bg-[#FFFBF0] p-6 sm:p-7">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
                07 · Development Process
              </h2>
              <ol className="mt-4 space-y-3 text-sm text-[#5E6472]">
                {project.developmentProcess.map((step, i) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold text-[#B45309]">
                      0{i + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="card-surface rounded-2xl border border-[#E2E8F0] bg-[#FFFBF0] p-6 sm:p-7">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
                08 · My Contribution
              </h2>
              <p className="mt-4 text-sm text-[#5E6472] leading-relaxed">
                {project.myContribution}
              </p>

              <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
                09 · Challenges &amp; Learning
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#5E6472]">
                {project.challengesAndLearning.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FFC107]" aria-hidden="true" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          {/* Screenshots Gallery (only rendered when screenshots or preview image exist) */}
          {screenshots.length > 0 || project.imageUrl ? (
            <Reveal>
              <div className="mb-4 flex items-center justify-between gap-2">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
                  10 · Screenshots
                </h2>
                {screenshots.length > 0 ? (
                  <span className="font-mono text-xs text-[#5E6472]">
                    {screenshots.length} images · click any to enlarge
                  </span>
                ) : null}
              </div>

              {screenshots.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {screenshots.map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#FFC107] hover:shadow-md"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#FFFBF0]">
                        <img
                          src={shot.src}
                          alt={shot.caption}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                        <span className="truncate text-xs font-medium text-[#00171F]">
                          {shot.caption}
                        </span>
                        <span className="shrink-0 font-mono text-[10px] text-[#B45309]">
                          0{idx + 1}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              ) : project.imageUrl ? (
                <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFBF0]">
                  <img
                    src={project.imageUrl}
                    alt={`${project.title} showcase`}
                    className="max-h-[460px] w-full object-cover"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E2E8F0] bg-[#FFFBF0]/70 px-6 py-12 text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] text-[#B45309]">
                    <ImageIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-[#00171F]">No verified screenshots supplied yet</p>
                  <p className="mt-1 max-w-md text-xs text-[#5E6472]">
                    Add authentic screenshots in <code className="font-mono text-[#00171F]">public/images/projects/</code> and wire them into <code className="font-mono text-[#00171F]">src/data/projects.ts</code>.
                  </p>
                </div>
              )}
            </Reveal>
          ) : null}

          {/* Next Project Navigation */}
          <div className="border-t border-[#E2E8F0] pt-10 flex items-center justify-between gap-4">
            <Link
              to="/#projects"
              className="text-sm text-[#5E6472] transition-colors hover:text-[#00171F]"
            >
              All Projects
            </Link>
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#00171F] transition-colors hover:border-[#FFC107]"
            >
              <span>Next: {nextProject.title}</span>
              <ArrowRight
                className="h-4 w-4 text-[#B45309] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Screenshot Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && screenshots[lightboxIdx] ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#00171F]/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={screenshots[lightboxIdx].caption}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#FFFFFF] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] bg-[#FFFBF0] px-5 py-3.5">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B45309]">
                    Screenshot 0{lightboxIdx + 1} / 0{screenshots.length}
                  </p>
                  <p className="truncate text-sm font-bold text-[#00171F]">
                    {screenshots[lightboxIdx].caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close screenshot preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#FFFFFF] text-[#5E6472] hover:border-[#00171F] hover:text-[#00171F]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative flex-1 overflow-auto bg-[#00171F]/5 p-3 sm:p-4">
                <img
                  src={screenshots[lightboxIdx].src}
                  alt={screenshots[lightboxIdx].caption}
                  className="mx-auto max-h-[72vh] w-auto rounded-xl object-contain"
                />
              </div>

              <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#FFFBF0] px-5 py-3">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((i) =>
                      i === null ? null : (i - 1 + screenshots.length) % screenshots.length
                    )
                  }
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-4 text-xs font-semibold text-[#00171F] hover:border-[#FFC107]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((i) =>
                      i === null ? null : (i + 1) % screenshots.length
                    )
                  }
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#FFC107] px-4 text-xs font-bold text-[#00171F] hover:bg-[#E5AD06]"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  );
}
