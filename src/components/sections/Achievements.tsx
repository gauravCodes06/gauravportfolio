import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Calendar,
  ExternalLink,
  Images,
  MapPin,
  Pause,
  Play,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { achievements } from '../../data';
import { Badge } from '../ui/Badge';

const AUTO_ADVANCE_MS = 2000;
const SWIPE_THRESHOLD_PX = 45;

const mobileCardVariants = {
  enter: (dir: 1 | -1) => ({ opacity: 0, x: dir * 64 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: 1 | -1) => ({ opacity: 0, x: dir * -64 }),
};

const desktopDeckVariants = {
  enter: (dir: 1 | -1) => ({
    opacity: 0,
    x: dir * 280,
    scale: 0.78,
    rotate: dir * 10,
    zIndex: 5,
  }),
  center: ({
    offset,
    isCenter,
  }: {
    offset: number;
    isCenter: boolean;
  }) => ({
    x: offset * 185,
    scale: isCenter ? 1 : 0.84,
    opacity: isCenter ? 1 : 0.45,
    rotate: offset * 6,
    zIndex: isCenter ? 20 : 10,
  }),
  exit: (dir: 1 | -1) => ({
    opacity: 0,
    x: dir * -280,
    scale: 0.78,
    rotate: dir * -10,
    zIndex: 1,
  }),
};

export function Achievements() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const total = achievements.length;
  const active = achievements[activeIdx];
  const activePhotos = active.photos ?? (active.photoUrl ? [active.photoUrl] : []);

  const prev = useCallback(() => {
    setDirection(-1);
    setPhotoIdx(0);
    setActiveIdx((i) => (i - 1 + total) % total);
  }, [total]);

  const next = useCallback(() => {
    setDirection(1);
    setPhotoIdx(0);
    setActiveIdx((i) => (i + 1) % total);
  }, [total]);

  const getOffset = (idx: number) => {
    let diff = idx - activeIdx;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const selectIdx = (idx: number) => {
    if (idx === activeIdx) return;
    setDirection(getOffset(idx) < 0 ? -1 : 1);
    setPhotoIdx(0);
    setActiveIdx(idx);
  };

  const openModal = (idx?: number) => {
    if (typeof idx === 'number') {
      setActiveIdx(idx);
    }
    setPhotoIdx(0);
    setModalOpen(true);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (modalOpen || isPaused || isInteracting || prefersReducedMotion || total <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setDirection(1);
      setPhotoIdx(0);
      setActiveIdx((i) => (i + 1) % total);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [modalOpen, isPaused, isInteracting, prefersReducedMotion, total, activeIdx]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    setIsInteracting(true);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    setIsInteracting(false);
    const touch = e.changedTouches[0];
    if (!start || !touch) return;
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        next();
      } else {
        prev();
      }
    }
  };

  const handleTouchCancel = () => {
    touchStartRef.current = null;
    setIsInteracting(false);
  };

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="overflow-hidden border-b border-[#E2E8F0] bg-[#FFFFFF] py-12 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left editorial column with mono counter + slim progress */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#B45309]">
              Hackathons &amp; Recognition
            </p>
            <h2
              id="achievements-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#00171F] sm:text-4xl lg:text-5xl leading-[1.08]"
            >
              Highlights &amp;{' '}
              <span className="relative inline-block">
                <span>Milestones</span>
                <span
                  className="absolute bottom-0.5 left-0 right-0 h-[4px] rounded-full bg-[#FFC107]"
                  aria-hidden="true"
                />
              </span>
            </h2>
            <p className="mt-4 text-sm text-[#5E6472] leading-relaxed sm:text-base">
              Verified hackathon placements, team wins, and milestones from LinkedIn. Tap any
              active card or click below to view the full story and event photos.
            </p>

            {/* Counter + slim progress bar */}
            <div className="mt-8 flex items-center gap-4">
              <span className="font-mono text-sm font-semibold text-[#00171F]">
                0{activeIdx + 1}{' '}
                <span className="text-[#5E6472]/60">/ 0{total}</span>
              </span>
              <div className="h-[2px] flex-1 max-w-[160px] overflow-hidden rounded-full bg-[#E2E8F0]">
                <motion.div
                  className="h-full bg-[#B45309]"
                  animate={{ width: `${((activeIdx + 1) / total) * 100}%` }}
                  transition={{ duration: 0.35 }}
                />
              </div>
            </div>

            {/* Active achievement summary card */}
            <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-[#FFFBF0] p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B45309]">
                  {active.event}
                </span>
                <Badge variant="forest">
                  {active.dateLabel || active.year || 'Verified'}
                </Badge>
              </div>
              <p className="mt-2.5 text-sm text-[#5E6472] leading-relaxed">
                {active.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openModal(activeIdx)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#00171F] px-4 py-1.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#FFC107] hover:text-[#00171F]"
                >
                  <Images className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {activePhotos.length > 0
                      ? `Open Full Story & Photos (${activePhotos.length})`
                      : 'Open Full Story'}
                  </span>
                </button>

                {active.relatedProjectSlug ? (
                  <Link
                    to={`/projects/${active.relatedProjectSlug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#B45309] hover:text-[#00171F]"
                  >
                    <span>Case study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ) : null}
              </div>
            </div>
          </div>

          {/* Right 3D Orbital / Fanned Card Deck */}
          <div
            className="lg:col-span-7"
            onMouseEnter={() => setIsInteracting(true)}
            onMouseLeave={() => setIsInteracting(false)}
          >
            {/* Mobile single active card (zero clipping on narrow phones) */}
            <div
              className="touch-pan-y select-none sm:hidden"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={handleTouchCancel}
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.button
                  key={active.id}
                  type="button"
                  custom={direction}
                  variants={mobileCardVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => openModal(activeIdx)}
                  className="mx-auto flex min-h-[340px] w-full max-w-[400px] flex-col justify-between rounded-3xl border border-[#B45309]/70 bg-[#FFFFFF] p-7 text-left shadow-xl shadow-slate-900/10"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFC107] text-[#00171F]">
                      {active.prize ? (
                        <Trophy className="h-7 w-7" aria-hidden="true" />
                      ) : (
                        <Award className="h-7 w-7" aria-hidden="true" />
                      )}
                    </div>
                    <span className="font-mono text-xs font-medium text-[#B45309]">
                      0{activeIdx + 1} / 0{total}
                    </span>
                  </div>

                  <div>
                    <p className="text-2xl font-bold tracking-tight text-[#00171F] leading-tight sm:text-3xl">
                      {active.prize || active.roleOrPlacement}
                    </p>
                    <p className="mt-2.5 text-base font-semibold text-[#B45309]">
                      {active.title}
                    </p>
                    <p className="mt-1.5 text-sm text-[#5E6472] leading-relaxed">
                      {active.organization}
                    </p>
                    <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00171F]">
                      <span>Tap to view details</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
                    </p>
                  </div>
                </motion.button>
              </AnimatePresence>
            </div>

            {/* Tablet / Desktop 3D Fanned Card Deck */}
            <div
              className="relative mx-auto hidden h-[430px] max-w-2xl touch-pan-y select-none items-center justify-center sm:flex lg:h-[450px]"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={handleTouchCancel}
            >
              <AnimatePresence initial={false} custom={direction}>
                {achievements.map((item, idx) => {
                  const offset = getOffset(idx);
                  const isCenter = offset === 0;
                  const isVisible = Math.abs(offset) <= 1;
                  if (!isVisible) return null;

                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      custom={direction}
                      variants={desktopDeckVariants}
                      initial="enter"
                      animate={{
                        x: offset * 185,
                        scale: isCenter ? 1 : 0.84,
                        opacity: isCenter ? 1 : 0.45,
                        rotate: offset * 6,
                        zIndex: isCenter ? 20 : 10,
                      }}
                      exit="exit"
                      onClick={() => (isCenter ? openModal(idx) : selectIdx(idx))}
                      aria-pressed={isCenter}
                      aria-label={
                        isCenter
                          ? `Open full details and photos for ${item.title}`
                          : `Select ${item.title}`
                      }
                      transition={{ type: 'spring', stiffness: 250, damping: 28 }}
                      className={`absolute flex h-[350px] w-[290px] flex-col justify-between rounded-3xl border p-7 text-left shadow-2xl transition-colors sm:h-[385px] sm:w-[330px] ${
                        isCenter
                          ? 'cursor-pointer border-[#B45309]/70 bg-[#FFFFFF] shadow-slate-900/15 hover:border-[#FFC107]'
                          : 'cursor-pointer border-[#E2E8F0] bg-[#FFFBF0] shadow-slate-900/5 hover:opacity-75'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFC107] text-[#00171F]">
                          {item.prize ? (
                            <Trophy className="h-7 w-7" aria-hidden="true" />
                          ) : (
                            <Award className="h-7 w-7" aria-hidden="true" />
                          )}
                        </div>
                        <span className="font-mono text-xs font-medium text-[#B45309]">
                          0{idx + 1}
                        </span>
                      </div>

                      <div>
                        <p className="text-2xl font-bold tracking-tight text-[#00171F] sm:text-[1.7rem] leading-tight line-clamp-2">
                          {item.prize || item.roleOrPlacement}
                        </p>
                        <p className="mt-2.5 text-base font-semibold text-[#B45309]">
                          {item.title}
                        </p>
                        <p className="mt-1.5 line-clamp-2 text-sm text-[#5E6472] leading-relaxed">
                          {item.organization}
                        </p>
                        {isCenter ? (
                          <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00171F]">
                            <span>Tap to view details</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
                          </p>
                        ) : null}
                      </div>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Bottom pill controls */}
            <div className="mt-5 flex items-center justify-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#FFFBF0] px-3 py-2 sm:gap-3 sm:px-4">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous achievement"
                  className="flex h-10 w-10 items-center justify-center rounded-full text-[#5E6472] transition-colors hover:bg-[#FFFFFF] hover:text-[#00171F]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => openModal(activeIdx)}
                  className="px-2 font-mono text-xs font-medium text-[#00171F] transition-colors hover:text-[#B45309] sm:text-sm"
                >
                  Browse highlights
                </button>
                {!prefersReducedMotion ? (
                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#FFFFFF] text-[#00171F] transition-colors hover:border-[#FFC107] hover:text-[#B45309]"
                  >
                    {isPaused ? (
                      <Play className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Pause className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next achievement"
                  className="flex h-10 w-10 items-center justify-center rounded-full text-[#5E6472] transition-colors hover:bg-[#FFFFFF] hover:text-[#00171F]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Compact quick-index dots */}
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              {achievements.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectIdx(idx)}
                  aria-label={`Select ${item.title}`}
                  className={`min-h-[34px] min-w-[42px] rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                    idx === activeIdx
                      ? 'border-[#FFC107] bg-[#FFC107]/25 text-[#00171F] font-semibold'
                      : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#5E6472] hover:text-[#00171F]'
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* LinkedIn-Style Highlight Detail Modal */}
      <AnimatePresence>
        {modalOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#00171F]/70 p-2.5 backdrop-blur-sm sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="highlight-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] shadow-2xl sm:max-h-[90vh] sm:rounded-3xl"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-3 border-b border-[#E2E8F0] bg-[#FFFBF0] px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B45309]">
                      {active.event}
                    </span>
                    <Badge variant="forest">{active.prize || active.roleOrPlacement}</Badge>
                  </div>
                  <h3
                    id="highlight-modal-title"
                    className="mt-1 text-xl font-bold text-[#00171F] sm:text-2xl"
                  >
                    {active.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close highlight details"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#FFFFFF] text-[#5E6472] transition-colors hover:border-[#00171F] hover:text-[#00171F]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 overflow-y-auto p-4 space-y-5 sm:p-6 sm:space-y-6">
                {/* Verified LinkedIn Photo Carousel */}
                {activePhotos.length > 0 ? (
                  <div className="space-y-3">
                    <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFBF0]">
                      <img
                        src={activePhotos[photoIdx] || activePhotos[0]}
                        alt={`${active.title} photo ${photoIdx + 1}`}
                        className="max-h-[360px] w-full object-contain bg-[#00171F]/5"
                      />
                      {activePhotos.length > 1 ? (
                        <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between pointer-events-none">
                          <button
                            type="button"
                            onClick={() =>
                              setPhotoIdx((p) => (p - 1 + activePhotos.length) % activePhotos.length)
                            }
                            aria-label="Previous photo"
                            className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#00171F] shadow-md hover:bg-[#FFC107]"
                          >
                            <ArrowLeft className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setPhotoIdx((p) => (p + 1) % activePhotos.length)}
                            aria-label="Next photo"
                            className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#00171F] shadow-md hover:bg-[#FFC107]"
                          >
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      ) : null}
                    </div>

                    {activePhotos.length > 1 ? (
                      <div className="flex items-center justify-center gap-2">
                        {activePhotos.map((src, i) => (
                          <button
                            key={src}
                            type="button"
                            onClick={() => setPhotoIdx(i)}
                            className={`h-2.5 rounded-full transition-all ${
                              i === photoIdx
                                ? 'w-7 bg-[#FFC107]'
                                : 'w-2.5 bg-[#E2E8F0] hover:bg-[#CBD5E1]'
                            }`}
                            aria-label={`View photo ${i + 1}`}
                          />
                        ))}
                      </div>
                    ) : null}
                  </div>
                ) : null}

                {/* Meta Row */}
                <div className="flex flex-wrap gap-4 border-y border-[#E2E8F0] py-3 text-xs text-[#5E6472]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
                    <span>{active.organization}</span>
                  </span>
                  {active.dateLabel ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
                      <span>{active.dateLabel}</span>
                    </span>
                  ) : null}
                  {active.team ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
                      <span>{active.team}</span>
                    </span>
                  ) : null}
                </div>

                {/* Full LinkedIn-style Post Description */}
                <div className="whitespace-pre-line text-sm text-[#00171F] leading-relaxed sm:text-[15px]">
                  {active.fullPostText || active.description}
                </div>

                {/* Team Members */}
                {active.teamMembers && active.teamMembers.length > 0 ? (
                  <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFBF0] p-4">
                    <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B45309]">
                      Team Members
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {active.teamMembers.map((member) => (
                        <span
                          key={member}
                          className="rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#00171F]"
                        >
                          {member}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#E2E8F0] bg-[#FFFBF0] px-4 py-3 sm:gap-3 sm:px-6 sm:py-3.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#00171F] hover:border-[#FFC107]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#00171F] hover:border-[#FFC107]"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  {active.relatedProjectSlug ? (
                    <Link
                      to={`/projects/${active.relatedProjectSlug}`}
                      onClick={() => setModalOpen(false)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-4 text-xs font-semibold text-[#00171F] hover:border-[#FFC107]"
                    >
                      <span>Project Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ) : null}
                  {active.linkedinPostUrl ? (
                    <a
                      href={active.linkedinPostUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#FFC107] px-4 text-xs font-bold text-[#00171F] hover:bg-[#E5AD06]"
                    >
                      <span>View on LinkedIn</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
