import { FileBadge2, ExternalLink } from 'lucide-react';
import { certifications } from '../../data';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { Badge } from '../ui/Badge';

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-b border-[#E2E8F0]/80 bg-[#FFFFFF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div id="certifications-heading">
          <SectionHeader
            eyebrow="Certifications"
            title="Verified credentials and learning milestones."
            description="Placeholder cards ready to be populated with real certificates, credential IDs, or Firebase Storage PDF links in src/data/certifications.ts."
          />
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {certifications.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.06}>
              <div className="card-surface flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-[#FFFBF0] p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] text-[#B45309]">
                    <FileBadge2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <Badge variant={cert.verificationStatus === 'placeholder' ? 'subtle' : 'forest'}>
                    {cert.verificationStatus === 'placeholder' ? 'Slot' : cert.date}
                  </Badge>
                </div>

                <h3 className="text-base font-semibold text-[#00171F]">{cert.title}</h3>
                <p className="mt-1 text-xs text-[#B45309]">{cert.issuer}</p>
                {cert.note ? (
                  <p className="mt-3 text-xs text-[#5E6472] leading-relaxed">{cert.note}</p>
                ) : null}

                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-medium text-[#B45309] hover:text-[#00171F]"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
