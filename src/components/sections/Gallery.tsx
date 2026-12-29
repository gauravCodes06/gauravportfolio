import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';

interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
}

interface GallerySection {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  photos: GalleryPhoto[];
}

const gallerySections: GallerySection[] = [
  {
    id: 'genesis',
    label: 'GENESIS 2026',
    title: 'GENESIS – The Hackathon (IMPACT 2026)',
    subtitle: "JSPM's Rajarshi Shahu College of Engineering, Pune · 1st Place (₹20,000 Prize)",
    photos: [
      { id: 'genesis-1', src: '/images/achievements/genesis-1.jpg', caption: 'GENESIS – The Hackathon (Photo 1)' },
      { id: 'genesis-2', src: '/images/achievements/genesis-2.jpg', caption: 'GENESIS – The Hackathon (Photo 2)' },
      { id: 'genesis-3', src: '/images/achievements/genesis-3.jpg', caption: 'GENESIS – IMPACT 2026 Certificate (Photo 3)' },
    ],
  },
  {
    id: 'dypdpu',
    label: 'DYPDPU',
    title: 'Team Akatsuki – DYPDPU Open Innovation',
    subtitle: 'DYPDPU, Pune · Open Innovation Winners (₹50,000 Prize)',
    photos: [
      { id: 'dypdpu-1', src: '/images/achievements/dypdpu-1.jpg', caption: 'DYPDPU Open Innovation (Photo 1)' },
      { id: 'dypdpu-2', src: '/images/achievements/dypdpu-2.jpg', caption: 'Team Akatsuki at DYPDPU (Photo 2)' },
    ],
  },
  {
    id: 'cascade',
    label: 'CASCADE 2026',
    title: 'CASCADE 2026 – TantraFiesta (IIIT Nagpur)',
    subtitle: 'CRISPR × ELEVATE · 2 Domain Wins (₹80,000 Combined Prizes)',
    photos: [
      { id: 'cascade-1', src: '/images/achievements/cascade-1.jpg', caption: 'CASCADE 2026 – IIIT Nagpur (Photo 1)' },
      { id: 'cascade-2', src: '/images/achievements/cascade-2.jpg', caption: 'CASCADE 2026 – IIIT Nagpur (Photo 2)' },
      { id: 'cascade-3', src: '/images/achievements/cascade-3.jpg', caption: 'TantraFiesta 2026 Stage – IIIT Nagpur (Photo 3)' },
      { id: 'cascade-4', src: '/images/achievements/cascade-4.jpg', caption: 'TantraFiesta 2026 Team – IIIT Nagpur (Photo 4)' },
    ],
  },
  {
    id: 'technex',
    label: 'TECHNEX 2026',
    title: 'TECHNEX 2026 – Software Hackathon',
    subtitle: 'St. Vincent Pallotti College of Engineering & Technology, Nagpur · Winners',
    photos: [
      { id: 'technex-1', src: '/images/achievements/technex-1.jpg', caption: 'TECHNEX 2026 – Nagpur (Photo 1)' },
      { id: 'technex-2', src: '/images/achievements/technex-2.jpg', caption: 'TECHNEX 2026 – Nagpur (Photo 2)' },
    ],
  },
  {
    id: 'hackkumbh',
    label: 'Hack_Kumbh 1.0',
    title: 'Hack_Kumbh 1.0 – YCCE Nagpur',
    subtitle: 'Domain Track Winner · "Most Prominent Startup Idea"',
    photos: [
      { id: 'hackkumbh-1', src: '/images/achievements/hackkumbh-1.jpg', caption: 'Hack_Kumbh 1.0 – YCCE Nagpur (Photo 1)' },
      { id: 'hackkumbh-2', src: '/images/achievements/hackkumbh-2.jpg', caption: 'Hack_Kumbh 1.0 – YCCE Nagpur (Photo 2)' },
      { id: 'hackkumbh-3', src: '/images/achievements/hackkumbh-3.jpg', caption: 'Hack_Kumbh 1.0 Stage – YCCE Nagpur (Photo 3)' },
    ],
  },
  {
    id: 'notevault',
    label: 'NoteVault',
    title: 'NoteVault – APCOER Hackathon',
    subtitle: 'APCOER, Pune · 2nd Rank',
    photos: [
      { id: 'notevault-1', src: '/images/achievements/notevault-1.jpg', caption: 'NoteVault – APCOER Hackathon (Photo 1)' },
      { id: 'notevault-2', src: '/images/achievements/notevault-2.jpg', caption: 'NoteVault – APCOER Hackathon (Photo 2)' },
      { id: 'notevault-3', src: '/images/achievements/notevault-3.jpg', caption: 'NoteVault – APCOER Certificate (Photo 3)' },
    ],
  },
  {
    id: 'profile',
    label: 'Profile',
    title: 'Profile Portrait',
    subtitle: 'Gaurav Mali · LinkedIn Profile Photo',
    photos: [
      { id: 'portrait-1', src: '/images/gaurav-portrait.jpg', caption: 'Gaurav Mali — Portrait' },
    ],
  },
];

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [lightboxPhoto, setLightboxPhoto] = useState<{
    sectionTitle: string;
    index: number;
    photos: GalleryPhoto[];
  } | null>(null);

  const visibleSections =
    activeFilter === 'all'
      ? gallerySections
      : gallerySections.filter((s) => s.id === activeFilter);

  const totalCount = gallerySections.reduce((sum, s) => sum + s.photos.length, 0);

  useEffect(() => {
    setLightboxPhoto(null);
  }, [activeFilter]);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
      if (e.key === 'ArrowLeft') {
        setLightboxPhoto((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.photos.length) % prev.photos.length,
              }
            : null
        );
      }
      if (e.key === 'ArrowRight') {
        setLightboxPhoto((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index + 1) % prev.photos.length,
              }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxPhoto]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-b border-[#E2E8F0] bg-[#FFFBF0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10 text-center">
          <h2
            id="gallery-heading"
            className="inline-block text-4xl font-bold tracking-tight text-[#00171F] sm:text-5xl"
          >
            <span className="relative inline-block">
              <span>Gallery</span>
              <span
                className="absolute bottom-0.5 left-0 right-0 h-[4px] rounded-full bg-[#FFC107]"
                aria-hidden="true"
              />
            </span>
          </h2>
        </div>

        {/* Section Filter Tabs */}
        <div className="mx-auto mb-12 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-1.5 shadow-xs sm:rounded-full">
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            aria-pressed={activeFilter === 'all'}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium tracking-wide transition-colors sm:rounded-full ${
              activeFilter === 'all'
                ? 'bg-[#FFC107] font-semibold text-[#00171F]'
                : 'text-[#5E6472] hover:text-[#00171F]'
            }`}
          >
            <span>All</span>
            <span className="font-mono text-[10px] opacity-75">{totalCount}</span>
          </button>

          {gallerySections.map((section) => {
            const selected = activeFilter === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => setActiveFilter(section.id)}
                aria-pressed={selected}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium tracking-wide transition-colors sm:rounded-full ${
                  selected
                    ? 'bg-[#FFC107] font-semibold text-[#00171F]'
                    : 'text-[#5E6472] hover:text-[#00171F]'
                }`}
              >
                <span>{section.label}</span>
                <span className="font-mono text-[10px] opacity-75">
                  {section.photos.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Event-Grouped Sections */}
        <div className="space-y-14">
          {visibleSections.map((section) => (
            <div key={section.id} className="space-y-5">
              <div className="flex flex-col justify-between gap-2 border-b border-[#E2E8F0] pb-3 sm:flex-row sm:items-end">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-[#00171F]">
                    {section.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#5E6472] sm:text-sm">
                    {section.subtitle}
                  </p>
                </div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B45309]">
                  {section.photos.length}{' '}
                  {section.photos.length === 1 ? 'photo' : 'photos'}
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {section.photos.map((photo, idx) => (
                  <motion.button
                    key={photo.id}
                    type="button"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: idx * 0.05 }}
                    onClick={() =>
                      setLightboxPhoto({
                        sectionTitle: section.title,
                        index: idx,
                        photos: section.photos,
                      })
                    }
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#FFC107] hover:shadow-md"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#00171F]/5">
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        loading="lazy"
                        className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                          section.id === 'profile' || photo.id === 'dypdpu-2' ? 'object-top' : 'object-center'
                        }`}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 px-4 py-3">
                      <span className="truncate text-xs font-semibold text-[#00171F]">
                        {photo.caption}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-[#B45309]">
                        0{idx + 1}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxPhoto ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#00171F]/80 p-2.5 backdrop-blur-sm sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPhoto.photos[lightboxPhoto.index].caption}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] shadow-2xl sm:max-h-[92vh] sm:rounded-3xl"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#FFFBF0] px-4 py-3 sm:gap-4 sm:px-5 sm:py-3.5">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B45309]">
                    {lightboxPhoto.sectionTitle} · {lightboxPhoto.index + 1} /{' '}
                    {lightboxPhoto.photos.length}
                  </p>
                  <p className="truncate text-sm font-bold text-[#00171F]">
                    {lightboxPhoto.photos[lightboxPhoto.index].caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxPhoto(null)}
                  aria-label="Close photo preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#FFFFFF] text-[#5E6472] hover:border-[#00171F] hover:text-[#00171F]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative flex-1 overflow-auto bg-[#00171F]/5 p-3 sm:p-4">
                <img
                  src={lightboxPhoto.photos[lightboxPhoto.index].src}
                  alt={lightboxPhoto.photos[lightboxPhoto.index].caption}
                  className="mx-auto max-h-[70vh] w-auto rounded-xl object-contain"
                />
              </div>

              {lightboxPhoto.photos.length > 1 ? (
                <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#FFFBF0] px-5 py-3">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxPhoto((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index - 1 + prev.photos.length) %
                                prev.photos.length,
                            }
                          : null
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
                      setLightboxPhoto((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index + 1) % prev.photos.length,
                            }
                          : null
                      )
                    }
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#FFC107] px-4 text-xs font-bold text-[#00171F] hover:bg-[#E5AD06]"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
