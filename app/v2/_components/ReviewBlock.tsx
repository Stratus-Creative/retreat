export type Review = { quote: string; author: string; meta: string };

type Props = {
  title: string;
  titleAccent?: string;          // italic suffix
  eyebrow?: string;              // default "Guest Reviews"
  reviews: Review[];
};

export function ReviewBlock({ title, titleAccent, eyebrow = 'Guest Reviews', reviews }: Props) {
  return (
    <section className="py-16 sm:py-24 px-5 sm:px-8" style={{ background: 'var(--v2-forest)', color: 'var(--v2-cream)' }}>
      <div className="max-w-[1100px] mx-auto text-center">
        <div className="text-[10px] tracking-[0.25em] uppercase mb-3 sm:mb-4 font-semibold" style={{ color: 'var(--v2-brass-light)' }}>
          — {eyebrow}
        </div>
        <h2 className="text-[28px] sm:text-[32px] lg:text-[38px] leading-tight mb-10 sm:mb-12 font-normal" style={{ fontFamily: 'var(--v2-font-display)' }}>
          {title}{titleAccent && <> <em style={{ color: 'var(--v2-brass-light)' }}>{titleAccent}</em></>}
        </h2>
        <div className={`grid gap-7 sm:gap-8 text-left ${reviews.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
          {reviews.map((r, i) => (
            <div key={i} className="pt-7" style={{ borderTop: '1px solid rgba(212,184,122,0.3)' }}>
              <div className="text-sm mb-3 tracking-[0.12em]" style={{ color: 'var(--v2-brass-light)' }}>★ ★ ★ ★ ★</div>
              <p className="text-[16px] leading-relaxed italic mb-4" style={{ fontFamily: 'var(--v2-font-display)' }}>
                &ldquo;{r.quote}&rdquo;
              </p>
              <div className="text-[10px] tracking-[0.15em] uppercase opacity-60">— {r.author} · {r.meta}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
