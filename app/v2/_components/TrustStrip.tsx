type Stat = { num: string; desc: string };

const STATS: Stat[] = [
  { num: '12', desc: 'Years Hosting' },
  { num: '04', desc: 'Properties' },
  { num: '22', desc: 'Five-Star Reviews' },
  { num: '0',  desc: 'Platform Fees' },
];

export function TrustStrip() {
  return (
    <section
      className="py-14 px-8 text-center"
      style={{
        background: 'var(--v2-cream)',
        borderTop: '1px solid var(--v2-line)',
        borderBottom: '1px solid var(--v2-line)',
      }}
    >
      <div className="text-[10px] tracking-[0.25em] uppercase mb-5 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>
        — By the Numbers
      </div>
      <div className="flex justify-center items-center gap-12 flex-wrap">
        {STATS.map(s => (
          <div key={s.desc} className="flex flex-col items-center">
            <div className="text-[36px] leading-none" style={{ fontFamily: 'var(--v2-font-display)' }}>
              <em style={{ color: 'var(--v2-forest)' }}>{s.num}</em>.
            </div>
            <div className="text-[10px] tracking-[0.15em] uppercase mt-1" style={{ color: 'var(--v2-ink-light)' }}>
              {s.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
