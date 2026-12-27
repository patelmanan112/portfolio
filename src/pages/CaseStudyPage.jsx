import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiDownload,
  FiGithub,
  FiPlay,
  FiYoutube,
} from 'react-icons/fi';
import { CASE_STUDIES } from '../data/portfolioData';
import Topbar from '../components/Topbar';
import ProjectPreview from '../components/ProjectPreview';
import ContactBand from '../components/ContactBand';
import SiteFooter from '../components/SiteFooter';

const CaseStudyPage = () => {
  const { slug } = useParams();
  const study = CASE_STUDIES.find((item) => item.slug === slug);

  if (!study) {
    return (
      <>
        <Helmet>
          <title>Project Not Found | Manan Patel</title>
        </Helmet>
        <Topbar tone="light" />
        <div className="hoarding-shell">
          <section className="page-card grid-coconut text-[#16130F] px-6 sm:px-10 pt-36 pb-28 min-h-[65vh] flex items-center justify-center">
            <div className="text-center max-w-md">
              <p className="font-code text-xs uppercase tracking-[0.2em] text-[#144536] mb-3">
                404 · Case Study Missing
              </p>
              <h1 className="font-display text-5xl sm:text-6xl mb-4">
                PROJECT NOT FOUND
              </h1>
              <p className="text-sm text-[#5D584E] mb-7">
                That case study link doesn&apos;t exist. Browse all featured projects and the practice archive instead.
              </p>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#16130F] text-[#F0E6D2] font-display text-xl tracking-[0.05em] hover:bg-[#144536] transition-colors"
              >
                <FiArrowLeft size={16} /> VIEW ALL PROJECTS
              </Link>
            </div>
          </section>
          <SiteFooter />
        </div>
      </>
    );
  }

  const others = CASE_STUDIES.filter((item) => item.slug !== study.slug).slice(0, 2);

  return (
    <>
      <Helmet>
        <title>{study.title} — Case Study | Manan Patel</title>
        <meta name="description" content={study.summary} />
      </Helmet>

      <Topbar tone="light" />

      <div className="hoarding-shell">
        <article className="page-card paper-light text-[#16130F] px-6 sm:px-10 md:px-14 lg:px-16 pt-28 sm:pt-32 pb-16 sm:pb-24">
          <div className="relative z-10 max-w-[1240px] mx-auto">
            {/* Back link */}
            <Link
              to="/work"
              className="inline-flex items-center gap-2 font-code text-xs uppercase tracking-[0.16em] text-[#5D584E] hover:text-[#16130F] transition-colors mb-10"
            >
              <FiArrowLeft size={14} /> Back to all projects
            </Link>

            {/* Hero Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-14 border-b border-[#16130F]/12">
              <div className="lg:col-span-6">
                <div className="flex flex-wrap gap-2 mb-6">
                  {study.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1.5 rounded-full bg-[#E9E6DD] text-[#16130F] text-xs font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h1 className="font-display text-[clamp(3.2rem,6.5vw,5.6rem)] leading-[0.9] mb-6">
                  <span className="text-[#16130F] block">{study.headlineTop}</span>
                  <span style={{ color: study.accentColor }} className="block">
                    {study.headlineAccent}
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-[#5D584E] leading-relaxed max-w-xl mb-6">
                  {study.summary}
                </p>

                {study.contribution && (
                  <div className="rounded-xl bg-[#E9E6DD]/80 border border-[#16130F]/12 px-4 py-3 mb-7 max-w-xl">
                    <p className="font-code text-[10px] uppercase tracking-[0.16em] text-[#144536] font-bold mb-1">
                      Individual Contribution
                    </p>
                    <p className="text-sm text-[#16130F] leading-relaxed">
                      {study.contribution}
                    </p>
                  </div>
                )}

                {/* Metadata Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 py-5 border-t border-b border-[#16130F]/12 mb-8">
                  <div>
                    <p className="font-code text-[10px] uppercase tracking-[0.16em] text-[#5D584E] mb-1">
                      Role
                    </p>
                    <p className="text-sm font-bold text-[#16130F]">{study.role}</p>
                  </div>
                  <div>
                    <p className="font-code text-[10px] uppercase tracking-[0.16em] text-[#5D584E] mb-1">
                      Status
                    </p>
                    <p className="text-sm font-bold text-[#16130F]">{study.timeline}</p>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <p className="font-code text-[10px] uppercase tracking-[0.16em] text-[#5D584E] mb-1">
                      Audience
                    </p>
                    <p className="text-sm font-bold text-[#16130F]">{study.users}</p>
                  </div>
                </div>

                {/* Action Links */}
                <div className="flex flex-wrap gap-3">
                  {study.live && (
                    <a
                      href={study.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#16130F] text-[#F0E6D2] font-display text-lg tracking-[0.05em] hover:bg-[#144536] transition-colors"
                    >
                      VIEW LIVE <FiArrowUpRight size={18} />
                    </a>
                  )}
                  {study.demoVideo && (
                    <a
                      href={study.demoVideo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#144536] text-[#F0E6D2] font-display text-lg tracking-[0.05em] hover:bg-[#0A1411] transition-colors"
                    >
                      <FiPlay size={16} /> WATCH DEMO
                    </a>
                  )}
                  {study.apkUrl && (
                    <a
                      href={study.apkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#E8C24A] text-[#0A1411] font-code text-xs font-bold uppercase tracking-wider hover:bg-[#16130F] hover:text-[#F0E6D2] transition-colors"
                    >
                      <FiDownload size={14} /> Download APK
                    </a>
                  )}
                  {study.github && (
                    <a
                      href={study.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#16130F]/20 text-[#16130F] font-code text-xs font-semibold uppercase tracking-wider hover:border-[#16130F] transition-colors"
                    >
                      <FiGithub size={15} /> Source Code
                    </a>
                  )}
                  {study.youtube && (
                    <a
                      href={study.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#144536]/35 text-[#144536] font-code text-xs font-semibold uppercase tracking-wider hover:bg-[#144536] hover:text-[#F0E6D2] transition-colors"
                    >
                      <FiYoutube size={15} /> Watch Demo
                    </a>
                  )}
                </div>
              </div>

              {/* Right Preview Frame */}
              <div className="lg:col-span-6">
                <div
                  className="rounded-[24px] p-4 sm:p-6 border border-[#16130F]/10 shadow-[0_24px_60px_rgba(14,12,10,0.12)] group"
                  style={{ backgroundColor: study.accentBg }}
                >
                  <div className="w-full aspect-[16/10] rounded-[14px] overflow-hidden bg-[#0A1411] shadow-lg">
                    <ProjectPreview project={study} />
                  </div>
                  <p className="font-code text-[11px] text-[#5D584E] mt-4 text-center">
                    {study.stack}
                  </p>
                </div>
              </div>
            </div>

            {/* Numbered Chapters */}
            <div className="max-w-[820px] mx-auto py-14 sm:py-18 space-y-12">
              {study.chapters.map((chapter) => (
                <section
                  key={chapter.num}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 pb-10 border-b border-[#16130F]/10 last:border-b-0"
                >
                  <div className="sm:col-span-4 flex items-baseline gap-3">
                    <span
                      className="font-code text-xs font-bold"
                      style={{ color: study.accentColor }}
                    >
                      {chapter.num}
                    </span>
                    <h2 className="font-display text-3xl text-[#16130F] leading-none">
                      {chapter.title}
                    </h2>
                  </div>

                  <div className="sm:col-span-8">
                    <p className="text-[15.5px] sm:text-base text-[#5D584E] leading-[1.75]">
                      {chapter.body}
                    </p>
                    {chapter.bullets && (
                      <ul className="mt-5 space-y-2.5">
                        {chapter.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-3 text-[15px] text-[#16130F] leading-relaxed"
                          >
                            <span
                              className="w-2 h-2 rounded-full mt-2 shrink-0"
                              style={{ backgroundColor: study.accentColor }}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </section>
              ))}

              {/* Summary Callout */}
              <div
                className="rounded-[24px] p-8 sm:p-10 text-[#F0E6D2] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
                style={{ backgroundColor: study.accentColor }}
              >
                <div>
                  <p className="font-code text-xs uppercase tracking-[0.2em] opacity-85 mb-2">
                    Summary
                  </p>
                  <p className="text-lg sm:text-xl font-semibold max-w-md">
                    {study.impact.label}
                  </p>
                </div>
                <span className="font-display text-6xl sm:text-7xl leading-none">
                  {study.impact.value}
                </span>
              </div>
            </div>

            {/* More Work */}
            <div className="pt-12 border-t border-[#16130F]/12">
              <div className="flex items-end justify-between mb-8">
                <h2 className="font-display text-4xl sm:text-5xl text-[#16130F]">
                  MORE WORK
                </h2>
                <Link
                  to="/work"
                  className="font-code text-xs uppercase tracking-wider text-[#144536] font-semibold hover:underline"
                >
                  View all →
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {others.map((other) => (
                  <Link
                    key={other.slug}
                    to={`/work/${other.slug}`}
                    data-cursor-label="VIEW CASE STUDY"
                    className="has-chip-cursor paper-surface rounded-[20px] p-4 border border-[#16130F]/14 group hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="relative z-10 w-full aspect-[16/9] rounded-[12px] overflow-hidden bg-[#0A1411] mb-4">
                      <ProjectPreview project={other} />
                    </div>
                    <div className="relative z-10 flex items-center justify-between gap-2 px-1">
                      <div className="min-w-0">
                        <h3 className="font-display text-2xl sm:text-3xl text-[#16130F]">
                          {other.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#5D584E] truncate">
                          {other.stack}
                        </p>
                      </div>
                      <FiArrowUpRight
                        size={20}
                        className="text-[#16130F] group-hover:text-[#144536] shrink-0"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </article>

        <ContactBand />
        <SiteFooter />
      </div>
    </>
  );
};

export default CaseStudyPage;
