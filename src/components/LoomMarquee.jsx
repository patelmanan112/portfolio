const LoomMarquee = ({ eyebrow, items }) => {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <section className="page-card bg-[#0A1411] text-[#F0E6D2]">
      {/* Top animated loom weave strip */}
      <div className="loom-strip" aria-hidden="true" />

      <div className="py-7 sm:py-9">
        {eyebrow && (
          <p className="font-code text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#C2B49B] text-center mb-5 px-4">
            {eyebrow}
          </p>
        )}

        <div className="ticker-wrap overflow-hidden">
          <div className="ticker-track items-center gap-10 sm:gap-14 pr-10 sm:pr-14">
            {repeated.map((label, idx) => (
              <span
                key={`${label}-${idx}`}
                className="flex items-center gap-10 sm:gap-14 whitespace-nowrap"
              >
                <span className="font-display text-3xl sm:text-4xl md:text-5xl text-[#F0E6D2] tracking-[0.04em] hover:text-[#E8C24A] transition-colors">
                  {label}
                </span>
                <span
                  className="w-2.5 h-2.5 rounded-full bg-[#E8C24A] shrink-0"
                  aria-hidden="true"
                />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom animated loom weave strip */}
      <div className="loom-strip loom-strip-reverse" aria-hidden="true" />
    </section>
  );
};

export default LoomMarquee;
