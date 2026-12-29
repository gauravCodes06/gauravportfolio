import { ArrowDown } from 'lucide-react';
import type { ArchitectureLayer } from '../../types/portfolio';

interface ArchitectureDiagramProps {
  layers: ArchitectureLayer[];
  title: string;
}

export function ArchitectureDiagram({ layers, title }: ArchitectureDiagramProps) {
  return (
    <div
      className="card-surface rounded-2xl border border-[#E2E8F0] bg-[#FFFBF0] p-6 sm:p-8"
      role="region"
      aria-label={`${title} architecture diagram`}
    >
      <div className="mb-6 flex items-center justify-between border-b border-[#E2E8F0] pb-4">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#B45309]">
          Conceptual Architecture
        </span>
        <span className="text-xs text-[#5E6472]">{layers.length} Layers</span>
      </div>

      <div className="flex flex-col items-stretch gap-3">
        {layers.map((layer, index) => (
          <div key={layer.label} className="flex flex-col items-center">
            <div className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-medium text-[#00171F]">{layer.label}</span>
                <span className="font-mono text-[11px] text-[#B45309]">
                  L{index + 1}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {layer.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 font-mono text-xs text-[#5E6472]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            {index < layers.length - 1 ? (
              <div className="my-1.5 flex items-center justify-center text-[#FFC107]" aria-hidden="true">
                <ArrowDown className="h-4 w-4" />
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
