import { Helmet } from 'react-helmet';
import { FiExternalLink, FiDownload } from 'react-icons/fi';
import {
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  RESUME_ACHIEVEMENTS,
  RESUME_HIGHLIGHT_PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import Topbar from '../components/Topbar';
import ContactBand from '../components/ContactBand';
import SiteFooter from '../components/SiteFooter';

const ResumePage = () => {
  return (
    <>
      <Helmet>
        <title>Résumé | Manan Patel</title>
        <meta
          name="description"
          content="Résumé of Manan Patel — Full-Stack Developer, Web & Mobile App Developer, AI Integrations. B.E. CSE at Swaminarayan University (CGPA 9.76, first year)."
        />
      </Helmet>

      <div className="print:hidden">
        <Topbar tone="light" />
      </div>

      <div className="hoarding-shell print:p-0 print:bg-white">
        <section className="page-card grid-coconut text-[#16130F] px-6 sm:px-10 md:px-14 lg:px-16 pt-28 sm:pt-32 pb-16 sm:pb-24 print:p-0 print:bg-none print:bg-white print:rounded-none">
          <div className="max-w-[980px] mx-auto">
            {/* Header controls */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#16130F]/12 mb-12 print:hidden">
              <div>
                <p className="font-code text-xs uppercase tracking-[0.2em] text-[#144536] font-semibold mb-3">
                  Curriculum Vitae
                </p>
                <h1 className="font-display text-[clamp(3.8rem,8vw,6.8rem)] leading-[0.88] text-[#16130F] mb-3">
                  RÉSUMÉ
                </h1>
                <p className="text-sm sm:text-base text-[#5D584E]">
                  Print-ready overview updated with current projects, links, and role focus.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={PROFILE.resumeDriveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#16130F] text-[#F0E6D2] font-display text-xl tracking-[0.05em] hover:bg-[#144536] transition-colors shadow-lg"
                >
                  OPEN ON DRIVE <FiExternalLink size={16} />
                </a>
                <a
                  href={PROFILE.resumePdfPath}
                  download
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#16130F]/20 text-[#16130F] font-code text-xs uppercase font-semibold tracking-wider hover:border-[#144536] hover:text-[#144536] transition-colors"
                >
                  <FiDownload size={14} /> PDF Copy
                </a>
              </div>
            </div>

            {/* Clean Printable Resume Sheet */}
            <article className="bg-white rounded-[18px] p-7 sm:p-11 md:p-14 border border-[#16130F]/14 shadow-[0_22px_54px_rgba(14,12,10,0.09)] text-[#111111] print:shadow-none print:border-0 print:rounded-none print:p-6">
              <header className="text-center pb-5 mb-5">
                <h2 className="text-3xl sm:text-[34px] font-extrabold tracking-[0.04em] text-[#111111] leading-tight">
                  {PROFILE.name}
                </h2>
                <p className="text-sm font-bold text-[#111111] mt-1">
                  {PROFILE.roleTitle}
                </p>
                <p className="text-[12.5px] sm:text-[13px] text-[#222222] mt-1.5">
                  {PROFILE.location} |{' '}
                  <a href={`mailto:${PROFILE.email}`} className="underline">
                    {PROFILE.email}
                  </a>
                </p>
                <p className="text-[12.5px] sm:text-[13px] text-[#111111] mt-1 flex flex-wrap justify-center gap-x-2 gap-y-1">
                  <a
                    href={PROFILE.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    mananpatel.cv
                  </a>
                  <span>|</span>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    GitHub
                  </a>
                  <span>|</span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    LinkedIn
                  </a>
                  <span>|</span>
                  <a
                    href={PROFILE.leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    LeetCode
                  </a>
                </p>
              </header>

              {/* Summary */}
              <section className="mb-5">
                <h3 className="text-[12px] font-extrabold uppercase tracking-[0.06em] border-b border-[#111111] pb-1 mb-2">
                  Profile Summary
                </h3>
                <p className="text-[13px] leading-[1.58] text-[#1f1f1f]">
                  {PROFILE.summary}
                </p>
              </section>

              {/* Education */}
              <section className="mb-5">
                <h3 className="text-[12px] font-extrabold uppercase tracking-[0.06em] border-b border-[#111111] pb-1 mb-2.5">
                  Education
                </h3>
                <div className="space-y-2.5">
                  {EDUCATION.map((edu) => (
                    <div key={edu.school}>
                      <div className="flex items-baseline justify-between gap-4">
                        <p className="text-[13.5px] font-bold text-[#111111]">
                          {edu.school}
                        </p>
                        <span className="text-[12.5px] text-[#222222] shrink-0">
                          {edu.date}
                        </span>
                      </div>
                      <p className="text-[12.5px] text-[#222222] mt-0.5">
                        {edu.degree}
                        {edu.score.includes('CGPA') ? ` · ${edu.score}` : ''}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Technical Skills */}
              <section className="mb-5">
                <h3 className="text-[12px] font-extrabold uppercase tracking-[0.06em] border-b border-[#111111] pb-1 mb-2.5">
                  Technical Skills
                </h3>
                <div className="space-y-1 text-[12.5px] leading-[1.55] text-[#1f1f1f]">
                  {SKILL_CATEGORIES.map((cat) => (
                    <p key={cat.title}>
                      <strong className="text-[#111111]">{cat.title}:</strong>{' '}
                      {cat.items.join(', ')}
                    </p>
                  ))}
                </div>
              </section>

              {/* Client Experience */}
              <section className="mb-5">
                <h3 className="text-[12px] font-extrabold uppercase tracking-[0.06em] border-b border-[#111111] pb-1 mb-2.5">
                  Client Work
                </h3>
                <div className="space-y-3">
                  {EXPERIENCE.map((exp) => (
                    <div key={exp.company}>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <p className="text-[13.5px] font-bold text-[#111111]">
                          {exp.company}
                        </p>
                        {exp.live ? (
                          <a
                            href={exp.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[12px] underline text-[#111111]"
                          >
                            {exp.live}
                          </a>
                        ) : (
                          <span className="text-[12.5px] text-[#222222]">
                            {exp.role}
                          </span>
                        )}
                      </div>
                      <ul className="list-disc pl-5 mt-1 space-y-1 text-[12.5px] leading-[1.55] text-[#1f1f1f]">
                        {exp.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Selected Projects */}
              <section className="mb-5">
                <h3 className="text-[12px] font-extrabold uppercase tracking-[0.06em] border-b border-[#111111] pb-1 mb-2.5">
                  Selected Projects
                </h3>
                <div className="space-y-3">
                  {RESUME_HIGHLIGHT_PROJECTS.map((proj) => (
                    <div key={proj.name}>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <p className="text-[13px] font-bold text-[#111111]">
                          {proj.name}
                        </p>
                        <span className="text-[12px] text-[#222222] shrink-0">
                          {proj.badge}
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mt-0.5">
                        <p className="text-[11.5px] italic text-[#333333]">
                          {proj.stack}
                        </p>
                        {(proj.live || proj.code) && (
                          <div className="flex items-center gap-1.5 text-[11.5px] shrink-0">
                            {proj.live && (
                              <a
                                href={proj.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline text-[#111111]"
                              >
                                Live / Demo
                              </a>
                            )}
                            {proj.live && proj.code && <span>·</span>}
                            {proj.code && (
                              <a
                                href={proj.code}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline text-[#111111]"
                              >
                                Code
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                      <ul className="list-disc pl-5 mt-1 space-y-0.5 text-[12px] leading-[1.5] text-[#1f1f1f]">
                        {proj.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Achievements & Certifications */}
              <section>
                <h3 className="text-[12px] font-extrabold uppercase tracking-[0.06em] border-b border-[#111111] pb-1 mb-2.5">
                  Achievements &amp; Certifications
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 list-disc pl-5 text-[12.5px] text-[#1f1f1f]">
                  {RESUME_ACHIEVEMENTS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </article>
          </div>
        </section>

        <div className="print:hidden">
          <ContactBand />
          <SiteFooter />
        </div>
      </div>
    </>
  );
};

export default ResumePage;
