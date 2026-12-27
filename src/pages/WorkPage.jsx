import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiArrowUpRight,
  FiDownload,
  FiGithub,
  FiGrid,
  FiList,
  FiPlay,
  FiYoutube,
} from 'react-icons/fi';
import {
  ADDITIONAL_PROJECTS,
  ARCHIVE_PROJECTS,
  CASE_STUDIES,
  FILTER_CATEGORIES,
} from '../data/portfolioData';
import Topbar from '../components/Topbar';
import ProjectPreview from '../components/ProjectPreview';
import ContactBand from '../components/ContactBand';
import SiteFooter from '../components/SiteFooter';

const WorkPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramFilter = searchParams.get('filter');
  const filter = FILTER_CATEGORIES.includes(paramFilter)
    ? paramFilter
    : 'Featured';

  const [viewMode, setViewMode] = useState('grid');

  const handleFilterChange = (cat) => {
    if (cat === 'Featured') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ filter: cat }, { replace: true });
    }
  };

  const isPracticeTab = filter === 'Practice & Design';

  const filteredCases = isPracticeTab
    ? []
    : CASE_STUDIES.filter((c) => c.categories.includes(filter));

  const filteredAdditional =
    filter === 'Featured'
      ? ADDITIONAL_PROJECTS
      : isPracticeTab
      ? []
      : ADDITIONAL_PROJECTS.filter((p) => p.categories.includes(filter));

  const showArchive = filter === 'Featured' || isPracticeTab;

  const spotlight =
    viewMode === 'grid' && filteredCases.length > 0 ? filteredCases[0] : null;
  const secondaryCases =
    viewMode === 'grid' && filteredCases.length > 1
      ? filteredCases.slice(1)
      : [];

  const leftCol = secondaryCases.filter((_, i) => i % 2 === 0);
  const rightCol = secondaryCases.filter((_, i) => i % 2 !== 0);

  return (
    <>
      <Helmet>
        <title>Projects &amp; Case Studies | Manan Patel</title>
        <meta
          name="description"
          content="Selected client websites, AI & SaaS platforms, mobile apps, and practice archive built by Manan Patel."
        />
      </Helmet>

      <Topbar tone="red" />

      <div className="hoarding-shell">
        {/* 1. EMERALD EDITORIAL SHOWCASE HEADER */}
        <section className="page-card grid-red text-[#F0E6D2] px-6 sm:px-10 md:px-14 lg:px-16 pt-28 sm:pt-32 pb-12 sm:pb-16">
          <div className="max-w-[1280px] mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-[#F0E6D2]/15">
              <div>
                <p className="font-code text-xs uppercase tracking-[0.22em] text-[#E8C24A] font-semibold mb-3">
                  Selected Work Index · Real-World First
                </p>
                <h1 className="font-display text-[clamp(3.6rem,8.5vw,7rem)] leading-[0.86] text-[#F0E6D2]">
                  PROJECTS &amp; <span className="text-[#E8C24A]">CASE STUDIES</span>
                </h1>
                <p className="text-sm sm:text-base text-[#F0E6D2]/85 max-w-xl mt-4 leading-relaxed">
                  Client websites, AI &amp; SaaS products, and mobile applications — with clear individual contributions on team builds and a separate practice &amp; design archive.
                </p>
              </div>

              <div className="flex items-center gap-6 shrink-0">
                <div>
                  <p className="font-display text-4xl sm:text-5xl text-[#E8C24A] leading-none">
                    {String(CASE_STUDIES.length).padStart(2, '0')}
                  </p>
                  <p className="font-code text-[10.5px] uppercase tracking-widest text-[#F0E6D2]/75 mt-1">
                    Featured
                  </p>
                </div>
                <div className="w-px h-10 bg-[#F0E6D2]/20" />
                <div>
                  <p className="font-display text-4xl sm:text-5xl text-[#F0E6D2] leading-none">
                    {String(ADDITIONAL_PROJECTS.length).padStart(2, '0')}
                  </p>
                  <p className="font-code text-[10.5px] uppercase tracking-widest text-[#F0E6D2]/75 mt-1">
                    Additional
                  </p>
                </div>
                <div className="w-px h-10 bg-[#F0E6D2]/20" />
                <div>
                  <p className="font-display text-4xl sm:text-5xl text-[#F0E6D2]/85 leading-none">
                    {String(ARCHIVE_PROJECTS.length).padStart(2, '0')}
                  </p>
                  <p className="font-code text-[10.5px] uppercase tracking-widest text-[#F0E6D2]/75 mt-1">
                    Archive
                  </p>
                </div>
              </div>
            </div>

            {/* Filter Pills + View Switcher Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6">
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter projects"
              >
                {FILTER_CATEGORIES.map((cat) => {
                  const active = filter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleFilterChange(cat)}
                      className={`px-4 py-2 rounded-full font-code text-xs uppercase tracking-wider font-semibold transition-all border cursor-pointer ${
                        active
                          ? 'bg-[#E8C24A] text-[#0A1411] border-[#E8C24A]'
                          : 'bg-[#0A1411]/35 text-[#F0E6D2] border-[#F0E6D2]/22 hover:border-[#E8C24A] hover:text-[#E8C24A]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {!isPracticeTab && (
                <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#0A1411]/45 border border-[#F0E6D2]/15 w-fit">
                  <button
                    type="button"
                    aria-pressed={viewMode === 'grid'}
                    onClick={() => setViewMode('grid')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-code text-xs uppercase tracking-wider transition-all cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-[#F0E6D2] text-[#0A1411] font-bold'
                        : 'text-[#F0E6D2]/75 hover:text-[#F0E6D2]'
                    }`}
                  >
                    <FiGrid size={13} /> Grid
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewMode === 'list'}
                    onClick={() => setViewMode('list')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-code text-xs uppercase tracking-wider transition-all cursor-pointer ${
                      viewMode === 'list'
                        ? 'bg-[#F0E6D2] text-[#0A1411] font-bold'
                        : 'text-[#F0E6D2]/75 hover:text-[#F0E6D2]'
                    }`}
                  >
                    <FiList size={13} /> Index
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 2. FEATURED CASE STUDIES (Coconut Paper) */}
        {!isPracticeTab && filteredCases.length > 0 && (
          <section className="page-card grid-coconut text-[#16130F] px-6 sm:px-10 md:px-14 lg:px-16 py-14 sm:py-20">
            <div className="max-w-[1280px] mx-auto">
              {viewMode === 'list' ? (
                <div className="border-t border-[#16130F]/14">
                  {filteredCases.map((study) => (
                    <Link
                      key={study.slug}
                      to={`/work/${study.slug}`}
                      data-cursor-label="VIEW CASE STUDY"
                      className="has-chip-cursor group grid grid-cols-1 md:grid-cols-12 gap-5 items-center py-7 border-b border-[#16130F]/14 hover:bg-[#E9E6DD]/55 -mx-4 px-4 rounded-xl transition-colors"
                    >
                      <div className="md:col-span-1 font-code text-sm font-bold text-[#144536]">
                        {study.index}
                      </div>
                      <div className="md:col-span-3">
                        <div className="w-full aspect-[16/10] rounded-[12px] overflow-hidden border border-[#16130F]/12">
                          <ProjectPreview project={study} />
                        </div>
                      </div>
                      <div className="md:col-span-5">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#144536] text-[#F0E6D2] font-code text-[10px] uppercase tracking-wider font-semibold">
                            {study.category}
                          </span>
                          <span className="font-code text-[11px] text-[#5D584E]">
                            {study.badge}
                          </span>
                        </div>
                        <h2 className="font-display text-3xl sm:text-4xl text-[#16130F] leading-[0.95] group-hover:text-[#144536] transition-colors mb-1.5">
                          {study.title}
                        </h2>
                        <p className="text-sm text-[#5D584E] leading-relaxed line-clamp-2">
                          {study.shortTagline}
                        </p>
                      </div>
                      <div className="md:col-span-3 flex md:flex-col items-start md:items-end justify-between gap-2">
                        <span className="font-code text-[11px] text-[#5D584E] md:text-right">
                          {study.role}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#16130F] text-[#F0E6D2] font-code text-[11px] font-bold uppercase tracking-wider group-hover:bg-[#144536] transition-colors">
                          Read <FiArrowUpRight size={14} />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="space-y-14">
                  {/* Spotlight Card */}
                  {spotlight && (
                    <motion.article
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="paper-surface rounded-[26px] p-4 sm:p-6 border border-[#16130F]/15 shadow-[0_22px_54px_rgba(10,20,17,0.1)] group"
                    >
                      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                        <Link
                          to={`/work/${spotlight.slug}`}
                          data-cursor-label="VIEW CASE STUDY"
                          className="has-chip-cursor lg:col-span-7 block relative w-full aspect-[16/10] rounded-[18px] overflow-hidden border border-[#16130F]/12"
                        >
                          <ProjectPreview project={spotlight} />
                          <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0A1411]/90 text-[#E8C24A] font-code text-[11px] font-bold tracking-wider">
                            {spotlight.badge} · {spotlight.index}
                          </span>
                        </Link>

                        <div className="lg:col-span-5 flex flex-col justify-between py-1">
                          <div>
                            <div className="flex flex-wrap gap-2 mb-4">
                              {spotlight.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-3 py-1 rounded-full bg-[#F4F3EF] border border-[#16130F]/12 font-code text-[11px] font-semibold text-[#144536]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>

                            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#16130F] leading-[0.9] mb-4">
                              {spotlight.title}
                            </h2>

                            <p className="text-[15px] sm:text-base text-[#5D584E] leading-relaxed mb-5">
                              {spotlight.summary}
                            </p>
                          </div>

                          <div>
                            <div className="grid grid-cols-2 gap-4 py-4 mb-6 border-t border-b border-[#16130F]/12">
                              <div>
                                <p className="font-code text-[10px] uppercase tracking-widest text-[#5D584E] mb-0.5">
                                  Type
                                </p>
                                <p className="text-xs sm:text-sm font-bold text-[#144536]">
                                  {spotlight.projectType}
                                </p>
                              </div>
                              <div>
                                <p className="font-code text-[10px] uppercase tracking-widest text-[#5D584E] mb-0.5">
                                  Role
                                </p>
                                <p className="text-xs sm:text-sm font-bold text-[#16130F]">
                                  {spotlight.role}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                              <Link
                                to={`/work/${spotlight.slug}`}
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#144536] text-[#F0E6D2] font-display text-xl tracking-[0.05em] hover:bg-[#0A1411] transition-colors"
                              >
                                READ CASE STUDY <FiArrowUpRight size={18} />
                              </Link>
                              {spotlight.live && (
                                <a
                                  href={spotlight.live}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-4 py-2.5 rounded-full border border-[#16130F]/20 font-code text-xs font-bold uppercase tracking-wider text-[#16130F] hover:border-[#144536] hover:text-[#144536] transition-colors"
                                >
                                  Live Site ↗
                                </a>
                              )}
                              {spotlight.github && (
                                <a
                                  href={spotlight.github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#16130F]/20 font-code text-xs font-bold uppercase tracking-wider text-[#16130F] hover:border-[#144536] hover:text-[#144536] transition-colors"
                                >
                                  <FiGithub size={14} /> Code
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  )}

                  {/* Staggered 2-Column Case Study Grid */}
                  {secondaryCases.length > 0 && (
                    <div className="flex flex-col md:flex-row gap-7 items-start">
                      <div className="w-full md:w-1/2 flex flex-col gap-7">
                        <AnimatePresence mode="popLayout">
                          {leftCol.map((study) => (
                            <ShowcaseCard key={study.slug} study={study} />
                          ))}
                        </AnimatePresence>
                      </div>
                      <div className="w-full md:w-1/2 flex flex-col gap-7 md:pt-12">
                        <AnimatePresence mode="popLayout">
                          {rightCol.map((study) => (
                            <ShowcaseCard key={study.slug} study={study} />
                          ))}
                        </AnimatePresence>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Additional Engineering Projects */}
              {filteredAdditional.length > 0 && (
                <div className="mt-20 pt-14 border-t border-[#16130F]/14">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
                    <div>
                      <p className="font-code text-xs uppercase tracking-[0.2em] text-[#144536] font-semibold mb-1.5">
                        Supporting Builds
                      </p>
                      <h2 className="font-display text-4xl sm:text-5xl text-[#16130F] leading-none">
                        ADDITIONAL <span className="text-[#144536]">PROJECTS</span>
                      </h2>
                    </div>
                    <span className="font-code text-xs uppercase tracking-widest text-[#5D584E]">
                      {filteredAdditional.length} builds
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {filteredAdditional.map((item) => (
                      <article
                        key={item.title}
                        className="paper-surface rounded-[20px] p-4 border border-[#16130F]/14 flex flex-col hover:-translate-y-1 transition-transform group"
                      >
                        <div className="relative z-10 w-full aspect-[16/10] rounded-[12px] overflow-hidden border border-[#16130F]/10 mb-4">
                          <ProjectPreview project={item} />
                          <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#0A1411]/90 text-[#E8C24A] font-code text-[9.5px] uppercase tracking-wider font-semibold">
                            {item.badge}
                          </span>
                        </div>
                        <div className="relative z-10 flex flex-wrap gap-1.5 mb-2">
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 rounded-full bg-[#F4F3EF] border border-[#16130F]/10 font-code text-[10px] text-[#5D584E]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <h3 className="relative z-10 font-display text-3xl text-[#16130F] mb-1.5">
                          {item.title}
                        </h3>
                        <p className="relative z-10 text-sm text-[#5D584E] leading-relaxed mb-5 flex-1">
                          {item.description}
                        </p>
                        <div className="relative z-10 pt-3.5 border-t border-[#16130F]/12 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            {item.github && (
                              <a
                                href={item.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-code text-[11px] font-bold text-[#16130F] hover:text-[#144536]"
                              >
                                <FiGithub size={13} /> Code
                              </a>
                            )}
                            {item.youtube && (
                              <a
                                href={item.youtube}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-code text-[11px] font-bold text-[#144536] hover:underline"
                              >
                                <FiYoutube size={13} /> Demo
                              </a>
                            )}
                          </div>
                          {item.live && (
                            <a
                              href={item.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-code text-[11px] font-bold uppercase tracking-wider text-[#144536] hover:underline"
                            >
                              Live <FiArrowUpRight size={13} />
                            </a>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* 3. PRACTICE & DESIGN ARCHIVE */}
        {showArchive && (
          <section
            id="archive"
            className="page-card grid-red text-[#F0E6D2] px-6 sm:px-10 md:px-14 lg:px-16 py-16 sm:py-22"
          >
            <div className="max-w-[1280px] mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#F0E6D2]/12 mb-10">
                <div>
                  <p className="font-code text-xs uppercase tracking-[0.2em] text-[#E8C24A] font-semibold mb-2">
                    Separately Archived Learning &amp; UI Explorations
                  </p>
                  <h2 className="font-display text-5xl sm:text-6xl leading-[0.9] text-[#F0E6D2]">
                    PRACTICE &amp; <span className="text-[#E8C24A]">DESIGN ARCHIVE</span>
                  </h2>
                </div>
                <span className="font-code text-xs uppercase tracking-widest text-[#C2B49B]">
                  {ARCHIVE_PROJECTS.length} builds
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {ARCHIVE_PROJECTS.map((item, idx) => (
                  <article
                    key={item.title}
                    className="rounded-[20px] bg-[#101E19] border border-[#F0E6D2]/12 p-4 flex flex-col hover:border-[#E8C24A]/50 hover:-translate-y-1 transition-all duration-300 group"
                  >
                    <div className="relative w-full aspect-[16/10] rounded-[12px] overflow-hidden border border-[#F0E6D2]/10 mb-4">
                      <ProjectPreview project={item} />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#0A1411]/88 text-[#E8C24A] font-code text-[10px] font-bold">
                        A{String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-full bg-[#0A1411] border border-[#F0E6D2]/12 font-code text-[10px] text-[#C2B49B]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl text-[#F0E6D2] mb-1.5 group-hover:text-[#E8C24A] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[13px] text-[#C2B49B] leading-relaxed mb-5 flex-1">
                      {item.description}
                    </p>

                    <div className="pt-3.5 border-t border-[#F0E6D2]/10 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3.5">
                        {item.github && (
                          <a
                            href={item.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-code text-[11px] font-semibold text-[#F0E6D2] hover:text-[#E8C24A] transition-colors"
                          >
                            <FiGithub size={13} /> Code
                          </a>
                        )}
                        {item.figma && (
                          <a
                            href={item.figma}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-code text-[11px] font-semibold text-[#E8C24A] hover:underline"
                          >
                            Figma
                          </a>
                        )}
                        {item.youtube && (
                          <a
                            href={item.youtube}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-code text-[11px] font-semibold text-[#C2B49B] hover:text-[#E8C24A] transition-colors"
                          >
                            <FiYoutube size={13} /> Demo
                          </a>
                        )}
                      </div>
                      {item.live && (
                        <a
                          href={item.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-code text-[11px] font-bold uppercase tracking-wider text-[#E8C24A] hover:underline"
                        >
                          Live <FiArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <ContactBand />
        <SiteFooter />
      </div>
    </>
  );
};

const ShowcaseCard = ({ study }) => (
  <motion.article
    layout
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.96 }}
    transition={{ duration: 0.32 }}
    className="paper-surface rounded-[22px] p-4 sm:p-5 border border-[#16130F]/14 shadow-[0_14px_34px_rgba(10,20,17,0.08)] hover:shadow-[0_24px_48px_rgba(10,20,17,0.16)] hover:-translate-y-1 transition-all duration-300 group flex flex-col"
  >
    <Link
      to={`/work/${study.slug}`}
      data-cursor-label="VIEW CASE STUDY"
      className="has-chip-cursor relative z-10 block w-full aspect-[16/10] rounded-[14px] overflow-hidden mb-5 border border-[#16130F]/10"
    >
      <ProjectPreview project={study} />
      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0A1411]/88 text-[#E8C24A] font-code text-[11px] font-bold">
        {study.index}
      </span>
      <span
        className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[#F0E6D2] font-code text-[10px] uppercase tracking-wider font-semibold"
        style={{ backgroundColor: study.accentColor }}
      >
        {study.category}
      </span>
    </Link>

    <div className="relative z-10 px-1 flex-1 flex flex-col">
      <div className="flex items-start justify-between gap-3 mb-2">
        <Link to={`/work/${study.slug}`}>
          <h3 className="font-display text-3xl sm:text-4xl text-[#16130F] leading-[0.94] group-hover:text-[#144536] transition-colors">
            {study.title}
          </h3>
        </Link>
        <span className="px-2.5 py-1 rounded-full bg-[#E8C24A] text-[#0A1411] font-code text-[10px] font-bold uppercase shrink-0">
          {study.impact?.value}
        </span>
      </div>

      <p className="text-sm sm:text-[15px] text-[#5D584E] leading-relaxed mb-3">
        {study.shortTagline}
      </p>

      {study.slug === 'wanderly' && (
        <p className="text-[11.5px] font-code text-[#144536] bg-[#E6F2EC] border border-[#144536]/20 rounded-lg px-3 py-2 mb-4">
          {study.contribution}
        </p>
      )}

      <div className="flex flex-wrap gap-1.5 mb-5">
        {study.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 rounded-full bg-[#F4F3EF] border border-[#16130F]/10 font-code text-[10.5px] text-[#5D584E]"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-3.5 border-t border-[#16130F]/12 flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/work/${study.slug}`}
          className="inline-flex items-center gap-1.5 font-code text-xs font-bold uppercase tracking-wider text-[#144536] hover:underline"
        >
          Case study <FiArrowUpRight size={14} />
        </Link>

        <div className="flex items-center gap-3">
          {study.github && (
            <a
              href={study.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#16130F]/75 hover:text-[#144536] transition-colors"
              aria-label={`${study.title} source code`}
            >
              <FiGithub size={16} />
            </a>
          )}
          {study.demoVideo && (
            <a
              href={study.demoVideo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-code text-[11px] font-bold text-[#144536] hover:underline"
            >
              <FiPlay size={12} /> Demo
            </a>
          )}
          {study.apkUrl && (
            <a
              href={study.apkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-code text-[11px] font-bold text-[#144536] hover:underline"
            >
              <FiDownload size={12} /> APK
            </a>
          )}
          {study.live && (
            <a
              href={study.live}
              target="_blank"
              rel="noopener noreferrer"
              className="font-code text-[11px] font-bold uppercase tracking-wider text-[#16130F] hover:text-[#144536] transition-colors"
            >
              Live ↗
            </a>
          )}
        </div>
      </div>
    </div>
  </motion.article>
);

export default WorkPage;
