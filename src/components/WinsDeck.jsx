import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { PROFILE, WINS_DECK } from '../data/portfolioData';

const STACK_POS = [
  { transform: 'translate3d(0px, 0px, 0px) rotate(-0.8deg)', zIndex: 3, opacity: 1 },
  { transform: 'translate3d(14px, 12px, 0px) rotate(2.4deg)', zIndex: 2, opacity: 0.9 },
  { transform: 'translate3d(-10px, 22px, 0px) rotate(-2.4deg)', zIndex: 1, opacity: 0.78 },
];

const WinsDeck = () => {
  const [active, setActive] = useState(0);
  const [liveStats, setLiveStats] = useState({ repos: null, solved: null });
  const total = WINS_DECK.length;

  useEffect(() => {
    let mounted = true;
    fetch(`https://api.github.com/users/${PROFILE.githubHandle}`)
      .then((r) => r.json())
      .then((d) => {
        if (mounted && typeof d?.public_repos === 'number') {
          setLiveStats((prev) => ({ ...prev, repos: d.public_repos }));
        }
      })
      .catch(() => {});

    fetch(`https://leetcode-api-faisalshohag.vercel.app/${PROFILE.leetcodeHandle}`)
      .then((r) => r.json())
      .then((d) => {
        if (mounted && typeof d?.totalSolved === 'number') {
          setLiveStats((prev) => ({ ...prev, solved: d.totalSolved }));
        }
      })
      .catch(() => {});

    return () => {
      mounted = false;
    };
  }, []);

  const goNext = () => setActive((prev) => (prev + 1) % total);
  const goPrev = () => setActive((prev) => (prev - 1 + total) % total);

  return (
    <section
      id="wins"
      className="page-card grid-red text-[#F0E6D2] px-6 sm:px-10 md:px-14 lg:px-16 py-16 sm:py-20 md:py-28"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left Controls Column (0.8fr feel) */}
        <div className="lg:col-span-5 flex flex-col items-start">
          <p className="font-code text-xs uppercase tracking-[0.2em] text-[#E8C24A] mb-3">
            Track Record
          </p>
          <h2 className="font-display text-[clamp(3.2rem,6vw,5.4rem)] leading-[0.9] text-[#F0E6D2] mb-5">
            PROOFS &amp; WINS
          </h2>
          <p className="text-sm sm:text-base text-[#C2B49B] leading-relaxed max-w-sm mb-8">
            Real podium finishes from offline hackathons, UI/UX competition results, and live coding telemetry.
          </p>

          {/* Compact live GitHub / LeetCode pill stats */}
          {(liveStats.repos !== null || liveStats.solved !== null) && (
            <div className="flex flex-wrap gap-2.5 mb-8">
              {liveStats.repos !== null && (
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-full bg-[#101E19] border border-[#F0E6D2]/15 font-code text-xs text-[#F0E6D2] hover:border-[#E8C24A] transition-colors"
                >
                  <span className="text-[#E8C24A] font-semibold">{liveStats.repos}</span> GitHub repos
                </a>
              )}
              {liveStats.solved !== null && (
                <a
                  href={PROFILE.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-full bg-[#101E19] border border-[#F0E6D2]/15 font-code text-xs text-[#F0E6D2] hover:border-[#E8C24A] transition-colors"
                >
                  <span className="text-[#E8C24A] font-semibold">{liveStats.solved}</span> LeetCode solved
                </a>
              )}
            </div>
          )}

          {/* Counter & 52px Cream Circular Controls */}
          <div className="flex items-center gap-5">
            <span className="font-code text-sm tracking-[0.14em] text-[#F0E6D2]">
              {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous milestone"
                className="w-[52px] h-[52px] rounded-full bg-[#F0E6D2] text-[#16130F] flex items-center justify-center hover:bg-[#E8C24A] hover:-translate-y-0.5 transition-all shadow-lg"
              >
                <FiArrowLeft size={20} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next milestone"
                className="w-[52px] h-[52px] rounded-full bg-[#F0E6D2] text-[#16130F] flex items-center justify-center hover:bg-[#E8C24A] hover:-translate-y-0.5 transition-all shadow-lg"
              >
                <FiArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Right Stacked Paper Cards Column (1.2fr feel) */}
        <div className="lg:col-span-7 relative min-h-[410px] sm:min-h-[365px]">
          {WINS_DECK.map((item, idx) => {
            const pos = (idx - active + total) % total;
            const style = STACK_POS[Math.min(pos, STACK_POS.length - 1)];

            return (
              <article
                key={item.id}
                onClick={() => {
                  if (pos !== 0) setActive(idx);
                }}
                style={{
                  ...style,
                  transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease',
                }}
                className={`paper-surface absolute inset-0 rounded-[22px] p-7 sm:p-9 border border-[#16130F]/15 shadow-[0_24px_60px_rgba(0,0,0,0.45)] flex flex-col justify-between ${
                  pos !== 0 ? 'cursor-pointer' : ''
                }`}
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="px-3 py-1 rounded-full bg-[#16130F] text-[#F0E6D2] font-code text-[10.5px] uppercase tracking-[0.14em]">
                      {item.badge}
                    </span>
                    <span className="font-code text-xs text-[#5D584E]">{item.index}</span>
                  </div>

                  <p className="text-[19px] sm:text-[23px] font-semibold leading-[1.45] text-[#16130F] tracking-[-0.015em]">
                    {item.quoteStart}
                    <span className="marker-gold">{item.highlight}</span>
                    {item.quoteEnd}
                  </p>
                </div>

                <div className="relative z-10 pt-6 mt-6 border-t border-[#16130F]/12 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={item.avatar}
                      alt={item.title}
                      className="w-12 h-12 rounded-full object-cover border-2 border-[#16130F]/15 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-bold text-sm sm:text-base text-[#16130F] truncate">
                        {item.personLabel}
                      </p>
                      <p className="text-xs sm:text-[13px] text-[#5D584E] truncate">
                        {item.subLabel}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={item.link}
                    aria-label={`View ${item.title}`}
                    className="w-10 h-10 rounded-full bg-[#16130F] text-[#F0E6D2] flex items-center justify-center hover:bg-[#144536] transition-colors shrink-0"
                  >
                    <FiArrowUpRight size={18} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WinsDeck;
