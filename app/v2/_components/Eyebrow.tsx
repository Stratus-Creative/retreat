type Props = { children: React.ReactNode; className?: string; tone?: 'light' | 'dark' };

export function Eyebrow({ children, className = '', tone = 'dark' }: Props) {
  const color = tone === 'dark' ? 'var(--v2-ink-light)' : 'var(--v2-brass-light)';
  return (
    <div
      className={`text-[10px] tracking-[0.25em] uppercase font-semibold ${className}`}
      style={{ color }}
    >
      — {children}
    </div>
  );
}
