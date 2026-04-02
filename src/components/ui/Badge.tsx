import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'gold' | 'green' | 'terracotta' | 'outline' | 'subtle';
  className?: string;
}

export function Badge({ children, variant = 'gold', className }: BadgeProps) {
  const variants = {
    gold: 'bg-[rgba(201,168,76,0.15)] text-[#C9A84C] border border-[rgba(201,168,76,0.4)]',
    green: 'bg-[rgba(46,204,138,0.15)] text-[#2ECC8A] border border-[rgba(46,204,138,0.4)]',
    terracotta: 'bg-[rgba(139,58,42,0.15)] text-[#B85A45] border border-[rgba(139,58,42,0.4)]',
    outline: 'bg-transparent text-[#C4B8A8] border border-[rgba(245,240,232,0.2)]',
    subtle: 'bg-[#1A1A24] text-[#C4B8A8] border border-[rgba(245,240,232,0.1)]',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 text-xs font-mono uppercase tracking-wider rounded-sm',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
