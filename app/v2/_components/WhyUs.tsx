type Reason = { num: string; title: string; body: string };

const REASONS: Reason[] = [
  {
    num: '1',
    title: 'Direct Booking, Honest Pricing',
    body: 'No platform fees, no service charges, no surge pricing. Call Lora directly at 706.922.9958 — the price you\'re quoted is the price you pay.',
  },
  {
    num: '2',
    title: 'One Host, Four Properties',
    body: 'Lora has owned and managed all four properties since 2014. You\'ll talk to her, not a call center. Same person on the phone, same person at check-in.',
  },
  {
    num: '3',
    title: 'Local Knowledge',
    body: 'Where to eat after a long Masters round. Where to launch your boat on Clarks Hill. The shortest walk to the South Gate. Lora\'s been here longer than the websites have.',
  },
];

export function WhyUs() {
  return (
    <section className="py-16 sm:py-24 px-5 sm:px-8 text-center" style={{ background: 'var(--v2-cream-warm)' }}>
      <div className="max-w-[1100px] mx-auto">
        <div className="text-[10px] tracking-[0.25em] uppercase mb-3 sm:mb-4 font-semibold" style={{ color: 'var(--v2-ink-light)' }}>
          — Why Chigoe Creek
        </div>
        <h2
          className="text-2xl sm:text-3xl lg:text-4xl mb-10 sm:mb-14 font-normal tracking-[0.04em] uppercase leading-tight"
          style={{ fontFamily: 'var(--v2-font-display)' }}
        >
          Owner-managed, since the beginning.
        </h2>
        <div className="grid md:grid-cols-3 gap-10 md:gap-12 text-left">
          {REASONS.map(r => (
            <div key={r.num}>
              <div className="flex items-start gap-3 mb-3 sm:mb-4">
                <div className="text-[44px] sm:text-[56px] leading-none font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
                  {r.num}<span className="italic">.</span>
                </div>
                <h3 className="text-[20px] sm:text-[22px] leading-tight font-normal mt-1.5 sm:mt-2 max-w-[200px]" style={{ fontFamily: 'var(--v2-font-display)' }}>
                  {r.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--v2-ink-mid)' }}>{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
