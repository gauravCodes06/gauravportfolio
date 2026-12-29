import { Reveal } from './Reveal';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const isCenter = align === 'center';
  return (
    <Reveal className={`mb-12 md:mb-16 ${isCenter ? 'text-center mx-auto max-w-2xl' : 'max-w-3xl'}`}>
      <div
        className={`mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#B45309] ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-6 bg-[#FFC107]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-[#00171F] sm:text-4xl md:text-5xl leading-[1.12]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base text-[#5E6472] sm:text-lg leading-relaxed">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
