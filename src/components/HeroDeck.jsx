import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { CASE_STUDIES } from '../data/portfolioData';
import ProjectPreview from './ProjectPreview';

const DECK_SLUGS = ['kraft-gifting', 'briefready', 'recalliq', 'kisan-dost', 'nexus-api'];
const DECK_PROJECTS = DECK_SLUGS.map((slug) =>
  CASE_STUDIES.find((c) => c.slug === slug)
).filter(Boolean);

const POS_STYLES = [
  { transform: 'translate3d(0px, 0px, 0px) rotate(-1.2deg) scale(1)', zIndex: 5, opacity: 1 },
  { transform: 'translate3d(10px, 10px, 0px) rotate(2deg) scale(0.96)', zIndex: 4, opacity: 0.96 },
  { transform: 'translate3d(20px, 20px, 0px) rotate(-2.2deg) scale(0.92)', zIndex: 3, opacity: 0.9 },
  { transform: 'translate3d(28px, 28px, 0px) rotate(2.8deg) scale(0.88)', zIndex: 2, opacity: 0.8 },
  { transform: 'translate3d(34px, 34px, 0px) rotate(-3.2deg) scale(0.84)', zIndex: 1, opacity: 0.65 },
];

const HeroDeck = () => {
  const [active, setActive] = useState(0);
  const total = DECK_PROJECTS.length;

  const goNext = () => setActive((prev) => (prev + 1) % total);
  const goPrev = () => setActive((prev) => (prev - 1 + total) % total);

  return (
    <div className="flex flex-col items-center lg:items-end w-full">
      {/* Deck Container */}
      <div className="relative w-full max-w-[440px] pr-6 sm:pr-8 mx-auto lg:mr-6 lg:ml-auto">
        <div className="relative w-full h-[395px] sm:h-[430px]">
        {DECK_PROJECTS.map((project, idx) => {
          const pos = (idx - active + total) % total;
          const style = POS_STYLES[Math.min(pos, POS_STYLES.length - 1)];
          const isFront = pos === 0;

          return (
            <div
              key={project.slug}
              style={{
                ...style,
                transition: 'transform 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease',
              }}
              className="absolute inset-0 origin-center"
            >
              {isFront ? (
                <Link
                  to={`/work/${project.slug}`}
                  data-cursor-label="VIEW CASE STUDY"
                  className="has-chip-cursor paper-surface block h-full w-full rounded-[22px] p-3.5 sm:p-4 border border-[#16130F]/18 shadow-[0_26px_54px_rgba(14,12,10,0.34)] flex flex-col group"
                >
                  <CardInner project={project} />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Show ${project.title}`}
                  className="paper-surface block h-full w-full rounded-[22px] p-3.5 sm:p-4 border border-[#16130F]/18 shadow-[0_20px_42px_rgba(14,12,10,0.24)] flex flex-col text-left cursor-pointer"
                >
                  <CardInner project={project} />
                </button>
              )}
            </div>
          );
        })}
        </div>
      </div>

      {/* Deck Controls */}
      <div className="flex items-center justify-between w-full max-w-[440px] mx-auto lg:mr-6 lg:ml-auto mt-12 px-1">
        <div className="flex items-center gap-3">
          <span className="font-code text-xs tracking-[0.16em] text-[#F0E6D2]/90">
            {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <Link
            to="/work"
            className="font-code text-[11px] uppercase tracking-wider text-[#E8C24A] hover:underline"
          >
            All 9 featured →
          </Link>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous project"
            className="w-11 h-11 rounded-full bg-[#F0E6D2] text-[#16130F] flex items-center justify-center shadow-[0_8px_18px_rgba(14,12,10,0.25)] hover:bg-[#E8C24A] hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <FiArrowLeft size={18} />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next project"
            className="w-11 h-11 rounded-full bg-[#F0E6D2] text-[#16130F] flex items-center justify-center shadow-[0_8px_18px_rgba(14,12,10,0.25)] hover:bg-[#E8C24A] hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <FiArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

const CardInner = ({ project }) => (
  <>
    {/* Card Preview */}
    <div className="relative z-10 w-full aspect-[16/10] rounded-[14px] overflow-hidden bg-[#0A1411] border border-[#16130F]/10 mb-4">
      <ProjectPreview project={project} />
      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0A1411]/88 text-[#F0E6D2] font-code text-[11px] font-semibold">
        {project.index}
      </span>
      <span
        className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[#F0E6D2] font-code text-[10px] uppercase tracking-wider font-semibold"
        style={{ backgroundColor: project.accentColor }}
      >
        {project.category}
      </span>
    </div>

    {/* Card Copy */}
    <div className="relative z-10 flex flex-col flex-1 px-1">
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <h3 className="font-display text-3xl text-[#16130F] leading-[0.95]">
          {project.title}
        </h3>
        <FiArrowUpRight
          size={20}
          className="text-[#16130F]/70 group-hover:text-[#144536] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-0.5"
        />
      </div>

      <p className="text-[13.5px] leading-relaxed text-[#5D584E] line-clamp-2 mb-4">
        {project.shortTagline}
      </p>

      <div className="mt-auto pt-3 border-t border-[#16130F]/10 flex items-center justify-between gap-2 text-[11px] font-code text-[#5D584E]">
        <span className="truncate">{project.stack}</span>
        <span className="text-[#16130F] font-semibold shrink-0">READ →</span>
      </div>
    </div>
  </>
);

export default HeroDeck;
