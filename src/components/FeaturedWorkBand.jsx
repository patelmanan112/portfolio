import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiDownload,
  FiGithub,
  FiGlobe,
  FiPlay,
  FiYoutube,
} from 'react-icons/fi';
import {
  ARCHIVE_PROJECTS,
  CASE_STUDIES,
  FILTER_CATEGORIES,
} from '../data/portfolioData';
import ProjectPreview from './ProjectPreview';

function getDisplayHost(url) {
  if (!url) return 'preview.local';
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'live-project';
  }
}

const FeaturedWorkBand = () => {
  const [filter, setFilter] = useState('Featured');
  const [activeIndex, setActiveIndex] = useState(0);

  const isPractice = filter === 'Practice & Design';
  const items = isPractice
    ? ARCHIVE_PROJECTS
    : CASE_STUDIES.filter((project) => project.categories.includes(filter));

  const safeIndex = items.length > 0 ? Math.min(activeIndex, items.length - 1) : 0;
  const activeProject = items[safeIndex];

  const handleFilterChange = (cat) => {
    setFilter(cat);
    setActiveIndex(0);
  };

  const goPrev = () => {
    if (!items.length) return;
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (!items.length) return;
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const handleRailKeyDown = (e, idx) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((idx + 1) % items.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((idx - 1 + items.length) % items.length);
    }
  };

  const stackList = activeProject
    ? Array.isArray(activeProject.stack)
      ? activeProject.stack
      : activeProject.stack.split(' · ')
    : [];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="page-card grid-red text-[#F0E6D2] px-6 sm:px-10 md:px-14 lg:px-16 py-14 sm:py-20"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* Heading Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#F0E6D2]/12 mb-6">
          <div>
            <p className="font-code text-xs uppercase tracking-[0.22em] text-[#E8C24A] font-semibold mb-1.5">
              Interactive Project Reel
            </p>
            <h2
              id="projects-heading"
              className="font-display text-[clamp(2.8rem,5.4vw,4.8rem)] leading-[0.88] text-[#F0E6D2]"
            >
              SELECTED <span className="text-[#E8C24A]">WORK</span>
            </h2>
          </div>

          <Link
            to={
              filter === 'Featured'
                ? '/work'
                : `/work?filter=${encodeURIComponent(filter)}`
            }
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F0E6D2] text-[#16130F] font-code text-xs font-bold uppercase tracking-wider hover:bg-[#E8C24A] transition-colors w-fit shrink-0"
          >
            Browse Full Index <FiArrowUpRight size={15} />
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 mb-7"
          role="group"
          aria-label="Filter projects by category"
        >
          {FILTER_CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => handleFilterChange(cat)}
                className={`px-4 py-1.5 rounded-full font-code text-[11px] uppercase tracking-wider font-semibold transition-all border cursor-pointer ${
                  active
                    ? 'bg-[#E8C24A] text-[#0A1411] border-[#E8C24A]'
                    : 'bg-[#101E19] text-[#F0E6D2] border-[#F0E6D2]/18 hover:border-[#E8C24A] hover:text-[#E8C24A]'
                }`}
              >
                {cat}
              </button>
            );
          })}
          <span className="ml-auto font-code text-[11px] uppercase tracking-wider text-[#C2B49B] hidden sm:inline">
            {String(safeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
        </div>

        {/* SPLIT-SCREEN INTERACTIVE SHOWCASE (Sized cleanly to fit one laptop viewport) */}
        {activeProject && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* LEFT: Compact Numbered Editorial Index Rail */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div
                className="flex lg:flex-col gap-2 lg:gap-0 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 lg:border-t lg:border-[#F0E6D2]/12 lg:divide-y lg:divide-[#F0E6D2]/10"
                role="tablist"
                aria-label="Project selector"
              >
                {items.map((proj, idx) => {
                  const isActive = idx === safeIndex;
                  const key = proj.slug || proj.title;
                  const numLabel = proj.index || `A${String(idx + 1).padStart(2, '0')}`;

                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      onKeyDown={(e) => handleRailKeyDown(e, idx)}
                      className={`group relative text-left shrink-0 lg:shrink lg:w-full transition-colors duration-200 cursor-pointer
                        px-3.5 py-2.5 lg:px-3.5 lg:py-2.5 rounded-xl lg:rounded-none border lg:border-0 ${
                          isActive
                            ? 'bg-[#144536]/55 border-[#E8C24A] lg:bg-[#101E19] text-[#F0E6D2]'
                            : 'bg-[#101E19]/50 lg:bg-transparent border-[#F0E6D2]/12 text-[#C2B49B] hover:text-[#F0E6D2] hover:lg:bg-[#101E19]/45'
                        }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="reel-active-bar"
                          className="hidden lg:block absolute left-0 top-0 bottom-0 w-[3px] bg-[#E8C24A]"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        />
                      )}

                      <div className="flex items-center justify-between gap-2.5">
                        <div className="flex items-baseline gap-3 min-w-0">
                          <span
                            className={`font-code text-[10.5px] font-bold shrink-0 ${
                              isActive ? 'text-[#E8C24A]' : 'text-[#C2B49B]/65'
                            }`}
                          >
                            {numLabel}
                          </span>
                          <div className="min-w-0">
                            <p
                              className={`font-display text-lg sm:text-xl lg:text-[23px] leading-[1.02] tracking-[0.02em] truncate ${
                                isActive
                                  ? 'text-[#F0E6D2]'
                                  : 'text-[#F0E6D2]/75 group-hover:text-[#F0E6D2]'
                              }`}
                            >
                              {proj.title}
                            </p>
                            <p className="hidden lg:block font-code text-[10px] text-[#C2B49B]/75 truncate mt-0.5">
                              {proj.badge || proj.category}
                            </p>
                          </div>
                        </div>

                        <FiArrowUpRight
                          size={15}
                          className={`hidden lg:block shrink-0 transition-transform duration-200 ${
                            isActive
                              ? 'text-[#E8C24A] translate-x-0.5 -translate-y-0.5'
                              : 'text-[#C2B49B]/35 group-hover:text-[#F0E6D2]'
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Prev / Next Reel Controls */}
              <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-[#F0E6D2]/12">
                <span className="font-code text-[11px] text-[#C2B49B]">
                  <span className="text-[#E8C24A] font-bold">
                    {String(safeIndex + 1).padStart(2, '0')}
                  </span>{' '}
                  of {String(items.length).padStart(2, '0')} · {filter}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous project"
                    className="w-9 h-9 rounded-full bg-[#101E19] border border-[#F0E6D2]/18 text-[#F0E6D2] flex items-center justify-center hover:bg-[#E8C24A] hover:text-[#0A1411] hover:border-[#E8C24A] transition-colors cursor-pointer"
                  >
                    <FiArrowLeft size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next project"
                    className="w-9 h-9 rounded-full bg-[#101E19] border border-[#F0E6D2]/18 text-[#F0E6D2] flex items-center justify-center hover:bg-[#E8C24A] hover:text-[#0A1411] hover:border-[#E8C24A] transition-colors cursor-pointer"
                  >
                    <FiArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT: Viewport-Fitted Browser Preview Stage */}
            <div className="lg:col-span-7 order-1 lg:order-2 lg:sticky lg:top-24">
              <div className="paper-surface rounded-[22px] border border-[#16130F]/20 overflow-hidden shadow-[0_26px_60px_rgba(10,20,17,0.42)]">
                {/* Browser Frame Header */}
                <div className="relative z-10 flex items-center justify-between gap-3 px-4 py-2.5 bg-[#0A1411] border-b border-[#16130F]/15">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F0E6D2]/30" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E8C24A]/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1D5E4A]" />
                  </div>

                  <div className="flex items-center gap-2 px-3 py-0.5 rounded-full bg-[#101E19] border border-[#F0E6D2]/12 font-code text-[10px] text-[#C2B49B] min-w-0 max-w-[65%]">
                    <FiGlobe size={10} className="text-[#E8C24A] shrink-0" />
                    <span className="truncate">
                      {getDisplayHost(activeProject.live || activeProject.github)}
                    </span>
                  </div>

                  <span className="font-code text-[10px] font-bold uppercase tracking-wider text-[#E8C24A] shrink-0">
                    {activeProject.index || `A${String(safeIndex + 1).padStart(2, '0')}`}
                  </span>
                </div>

                {/* Constrained Height Screenshot so Full Card Always Fits Screen */}
                <div className="relative z-10 w-full aspect-[16/9] max-h-[340px] bg-[#0A1411] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeProject.slug || activeProject.title}
                      initial={{ opacity: 0, scale: 1.015 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0"
                    >
                      <ProjectPreview project={activeProject} />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Compact Details Panel (Warm Paper Stock #CDC9B6 + Ink #16130F) */}
                <div className="relative z-10 p-5 sm:p-6 border-t border-[#16130F]/14">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`meta-${activeProject.slug || activeProject.title}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                    >
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#144536] font-code text-[10px] uppercase tracking-wider font-bold text-[#F0E6D2]">
                          {activeProject.badge || activeProject.category}
                        </span>
                        {activeProject.role && (
                          <span className="font-code text-[10.5px] font-semibold text-[#5D584E]">
                            {activeProject.role}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-3xl sm:text-[38px] text-[#16130F] leading-[0.94] mb-2">
                        {activeProject.title}
                      </h3>

                      <p className="text-[13.5px] text-[#5D584E] leading-relaxed line-clamp-2 mb-3">
                        {activeProject.summary || activeProject.description}
                      </p>

                      {activeProject.slug === 'wanderly' && (
                        <p className="text-[11px] font-code text-[#144536] bg-[#F4F3EF] border border-[#144536]/25 rounded-lg px-3 py-1.5 mb-3">
                          {activeProject.contribution}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {stackList.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-full bg-[#F4F3EF] border border-[#16130F]/14 font-code text-[10px] font-medium text-[#16130F]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[#16130F]/14">
                        {activeProject.slug && (
                          <Link
                            to={`/work/${activeProject.slug}`}
                            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#144536] text-[#F0E6D2] font-display text-lg tracking-[0.05em] hover:bg-[#0A1411] transition-colors"
                          >
                            CASE STUDY <FiArrowUpRight size={15} />
                          </Link>
                        )}
                        {activeProject.live && (
                          <a
                            href={activeProject.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-code text-[11px] font-bold uppercase tracking-wider transition-colors ${
                              activeProject.slug
                                ? 'bg-[#F4F3EF] border border-[#16130F]/20 text-[#16130F] hover:border-[#144536] hover:text-[#144536]'
                                : 'bg-[#144536] text-[#F0E6D2] hover:bg-[#0A1411]'
                            }`}
                          >
                            Live Site <FiArrowUpRight size={13} />
                          </a>
                        )}
                        {activeProject.demoVideo && (
                          <a
                            href={activeProject.demoVideo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A1411] text-[#F0E6D2] font-code text-[11px] font-bold uppercase tracking-wider hover:bg-[#144536] transition-colors"
                          >
                            <FiPlay size={12} /> Demo
                          </a>
                        )}
                        {activeProject.apkUrl && (
                          <a
                            href={activeProject.apkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E8C24A] text-[#0A1411] font-code text-[11px] font-bold uppercase tracking-wider hover:bg-[#16130F] hover:text-[#F0E6D2] transition-colors"
                          >
                            <FiDownload size={12} /> APK
                          </a>
                        )}
                        {activeProject.github && (
                          <a
                            href={activeProject.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#16130F]/22 text-[#16130F] font-code text-[11px] font-bold uppercase tracking-wider hover:bg-[#16130F] hover:text-[#F0E6D2] transition-colors"
                          >
                            <FiGithub size={13} /> Code
                          </a>
                        )}
                        {activeProject.figma && (
                          <a
                            href={activeProject.figma}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E8C24A] text-[#0A1411] font-code text-[11px] font-bold uppercase tracking-wider hover:bg-[#16130F] hover:text-[#F0E6D2] transition-colors"
                          >
                            Figma
                          </a>
                        )}
                        {activeProject.youtube && (
                          <a
                            href={activeProject.youtube}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#16130F]/22 text-[#16130F] font-code text-[11px] font-bold uppercase tracking-wider hover:bg-[#16130F] hover:text-[#F0E6D2] transition-colors"
                          >
                            <FiYoutube size={13} /> Video
                          </a>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedWorkBand;
