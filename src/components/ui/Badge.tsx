import type { ReactNode } from 'react';

type BadgeVariant = 'default' | 'forest' | 'subtle' | 'warning';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-[#FFFBF0] text-[#5E6472] border-[#E2E8F0]',
  forest: 'bg-[#FFC107]/20 text-[#92400E] border-[#FFC107]/60',
  subtle: 'bg-[#F8FAFC] text-[#5E6472] border-[#E2E8F0]',
  warning: 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]/50',
};

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
