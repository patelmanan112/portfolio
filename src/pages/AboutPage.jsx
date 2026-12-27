import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiAward,
  FiArrowUpRight,
  FiCode,
  FiCpu,
  FiDatabase,
  FiLayers,
  FiServer,
  FiTool,
  FiX,
} from 'react-icons/fi';
import {
  FaCss3Alt,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJs,
  FaNodeJs,
  FaPython,
  FaReact,
} from 'react-icons/fa';
import {
  SiAlgorand,
  SiC,
  SiCloudflare,
  SiCplusplus,
  SiExpo,
  SiExpress,
  SiFastapi,
  SiFramer,
  SiMongodb,
  SiMysql,
  SiNetlify,
  SiNextdotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si';
import { Link } from 'react-router-dom';
import {
  ABOUT_MARQUEE_ITEMS,
  CERTIFICATES,
  EDUCATION,
  EXPERIENCE,
  HACKATHON_GALLERIES,
  PROFILE,
  RESUME_ACHIEVEMENTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import Topbar from '../components/Topbar';
import LoomMarquee from '../components/LoomMarquee';
import ContactBand from '../components/ContactBand';
import SiteFooter from '../components/SiteFooter';

const SKILL_GROUP_META = {
  Languages: { icon: FiCode, caption: 'Core programming & web foundations', dark: false },
  'Frontend & Mobile': { icon: FiLayers, caption: 'Responsive web & cross-platform apps', dark: false },
  'Backend & Edge': { icon: FiServer, caption: 'REST APIs, auth & edge runtimes', dark: false },
  'AI & Data': { icon: FiCpu, caption: 'LLMs, RAG retrieval & voice pipelines', dark: true },
  'Databases & ORM': { icon: FiDatabase, caption: 'Relational, document & edge storage', dark: false },
  'Tools & Deployment': { icon: FiTool, caption: 'Shipping, containers & version control', dark: false },
};

const TECH_ICONS = {
  C: SiC,
  'C++': SiCplusplus,
  Python: FaPython,
  'JavaScript (ES6+)': FaJs,
  TypeScript: SiTypescript,
  HTML5: FaHtml5,
  CSS3: FaCss3Alt,
  'React.js': FaReact,
  'Next.js': SiNextdotjs,
  'React Native': FaReact,
  Expo: SiExpo,
  'Tailwind CSS': SiTailwindcss,
  'Framer Motion': SiFramer,
  'Node.js': FaNodeJs,
  'Express.js': SiExpress,
  'Flask / FastAPI': SiFastapi,
  'Cloudflare Workers': SiCloudflare,
  PostgreSQL: SiPostgresql,
  Prisma: SiPrisma,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  'Cloudflare D1': SiCloudflare,
  Git: FaGitAlt,
  GitHub: FaGithub,
  Docker: FaDocker,
  Postman: SiPostman,
  'Algorand TestNet': SiAlgorand,
  Vercel: SiVercel,
  Netlify: SiNetlify,
};

const INTEREST_PILLS = [
  { label: 'CODE', bg: '#16130F', text: '#F0E6D2', rotate: '-4deg' },
  { label: 'SYSTEMS', bg: '#144536', text: '#F0E6D2', rotate: '3deg' },
  { label: 'HACKATHONS', bg: '#E8C24A', text: '#16130F', rotate: '-2.5deg' },
  { label: 'UI/UX', bg: '#0E3227', text: '#E8C24A', rotate: '4deg' },
  { label: 'DSA', bg: '#1D5E4A', text: '#F0E6D2', rotate: '-3deg' },
];

const AboutPage = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    if (selectedCert) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <>
      <Helmet>
        <title>About Me | Manan Patel</title>
        <meta
          name="description"
          content="Learn about Manan Patel — B.Tech CSE student, hackathon winner, full-stack developer, and UI/UX builder."
        />
      </Helmet>

      <Topbar tone="light" />

      <div className="hoarding-shell">
        {/* 1. ABOUT HERO — Coconut Paper + 56px Grid */}
        <section className="page-card grid-coconut text-[#16130F] px-6 sm:px-10 md:px-14 lg:px-16 pt-28 sm:pt-32 pb-16 sm:pb-24">
          <div className="max-w-[1260px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="font-code text-xs uppercase tracking-[0.2em] text-[#144536] font-semibold mb-4">
                About Me
              </p>

              <h1 className="font-display text-[clamp(3.6rem,8vw,6.8rem)] leading-[0.88] text-[#16130F] mb-7">
                A BUILDER,
                <br />
                <span className="text-[#144536]">BY NATURE.</span>
              </h1>

              {/* 5 Tilted Colorful Pill Tags */}
              <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-8">
                {INTEREST_PILLS.map((pill) => (
                  <span
                    key={pill.label}
                    style={{
                      backgroundColor: pill.bg,
                      color: pill.text,
                      transform: `rotate(${pill.rotate})`,
                    }}
                    className="px-4 py-1.5 rounded-full font-display text-lg tracking-[0.06em] shadow-sm hover:rotate-0 transition-transform"
                  >
                    {pill.label}
                  </span>
                ))}
              </div>

              <div className="space-y-4 text-[16px] sm:text-[17.5px] leading-[1.7] text-[#5D584E] max-w-xl">
                <p>
                  I&apos;m <strong className="text-[#16130F]">Manan Patel</strong>, a Computer Science Engineering student at Swaminarayan University (9.76 CGPA, first year) and a full-stack developer building business websites, SaaS products, AI integrations, and mobile apps.
                </p>
                <p>
                  I thrive under hackathon clocks—turning messy problem statements into working products that people can actually click, test, and remember.
                </p>
              </div>
            </div>

            {/* Right: Taped Cream Polaroid + Geometric Emblem Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[330px]">
                {/* Overlapping geometric crest card behind */}
                <div className="hidden sm:flex absolute -right-8 -bottom-8 w-36 h-36 rounded-[18px] bg-[#144536] border border-[#16130F]/15 shadow-xl rotate-[8deg] items-center justify-center z-0">
                  <svg viewBox="0 0 100 100" className="w-24 h-24" aria-hidden="true">
                    <circle cx="50" cy="50" r="36" fill="none" stroke="#E8C24A" strokeWidth="2.5" strokeDasharray="6 4" />
                    <path d="M50 18 L58 42 L82 50 L58 58 L50 82 L42 58 L18 50 L42 42 Z" fill="#F0E6D2" />
                    <circle cx="50" cy="50" r="8" fill="#0A1411" />
                  </svg>
                </div>

                {/* Taped Polaroid Portrait */}
                <figure className="paper-surface relative z-10 rounded-[14px] p-3.5 pb-12 border border-[#16130F]/18 shadow-[0_24px_56px_rgba(14,12,10,0.2)] -rotate-[2.5deg] hover:rotate-0 transition-transform duration-300">
                  <span
                    className="masking-tape absolute -top-3.5 left-1/2 -translate-x-1/2 w-20 h-6 rounded-[2px] rotate-[2deg] z-20"
                    aria-hidden="true"
                  />
                  <img
                    src={PROFILE.profileImage}
                    alt="Manan Patel portrait"
                    className="w-full aspect-[4/5] object-cover object-top rounded-[8px] relative z-10"
                  />
                  <figcaption className="absolute bottom-3 left-0 right-0 text-center font-code text-xs uppercase tracking-[0.14em] text-[#5D584E] z-10">
                    Gujarat, India · 2026
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* 2. LOOM WEAVE MARQUEE */}
        <LoomMarquee eyebrow="PLACES, TOOLS & OBSESSIONS" items={ABOUT_MARQUEE_ITEMS} />

        {/* 3. EDUCATION CHAPTER */}
        <section
          id="education"
          className="page-card grid-coconut text-[#16130F] px-6 sm:px-10 md:px-14 lg:px-16 py-16 sm:py-22"
        >
          <div className="max-w-[1100px] mx-auto">
            <div className="flex items-center gap-4 mb-10">
              <span className="w-11 h-11 rounded-full bg-[#144536] text-[#F0E6D2] font-code text-sm font-bold flex items-center justify-center shrink-0">
                01
              </span>
              <h2 className="font-display text-4xl sm:text-6xl text-[#16130F] leading-none">
                EDUCATION
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {EDUCATION.map((edu) => (
                <article
                  key={edu.school}
                  className="paper-surface rounded-[20px] p-6 sm:p-8 border border-[#16130F]/14 flex flex-col"
                >
                  <div className="relative z-10 flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-[#16130F] text-[#F0E6D2] font-code text-[10.5px] uppercase tracking-wider">
                      {edu.status}
                    </span>
                    <span className="font-code text-xs text-[#5D584E]">{edu.date}</span>
                  </div>
                  <h3 className="relative z-10 font-display text-3xl text-[#16130F] mb-1">
                    {edu.school}
                  </h3>
                  <p className="relative z-10 text-sm font-bold text-[#144536] mb-1">
                    {edu.degree}
                  </p>
                  <p className="relative z-10 font-code text-xs text-[#5D584E] mb-4">
                    {edu.location}
                  </p>
                  <p className="relative z-10 text-sm text-[#5D584E] leading-relaxed mb-5 flex-1">
                    {edu.description}
                  </p>
                  <span className="relative z-10 w-fit px-3.5 py-1.5 rounded-full bg-[#E8C24A] text-[#16130F] font-code text-xs font-bold">
                    {edu.score}
                  </span>
                </article>
              ))}
            </div>

            {/* Experience Card from fresh resume */}
            <div className="mt-8">
              {EXPERIENCE.map((exp) => (
                <article
                  key={exp.company}
                  className="paper-surface rounded-[20px] p-6 sm:p-8 border border-[#16130F]/14"
                >
                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
                    <h3 className="font-display text-3xl text-[#16130F]">
                      CLIENT WORK · <span className="text-[#144536]">{exp.company}</span>
                    </h3>
                    {exp.live ? (
                      <a
                        href={exp.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-code text-xs font-bold text-[#144536] hover:underline w-fit"
                      >
                        Visit live site <FiArrowUpRight size={13} />
                      </a>
                    ) : (
                      <span className="font-code text-xs text-[#5D584E]">{exp.role}</span>
                    )}
                  </div>
                  <ul className="relative z-10 list-disc pl-5 space-y-1.5 text-sm text-[#5D584E] leading-relaxed">
                    {exp.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* Resume Achievements strip */}
            <div className="mt-6 flex flex-wrap gap-2">
              {RESUME_ACHIEVEMENTS.map((item) => (
                <span
                  key={item}
                  className="px-3.5 py-1.5 rounded-full bg-[#16130F] text-[#F0E6D2] font-code text-xs"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 4. HACKATHON WINS — Vermillion Grid */}
        <section
          id="hackathons"
          className="page-card grid-red text-[#F0E6D2] px-6 sm:px-10 md:px-14 lg:px-16 py-16 sm:py-22"
        >
          <div className="max-w-[1160px] mx-auto">
            <div className="flex items-center gap-4 mb-10">
              <span className="w-11 h-11 rounded-full bg-[#E8C24A] text-[#16130F] font-code text-sm font-bold flex items-center justify-center shrink-0">
                02
              </span>
              <h2 className="font-display text-4xl sm:text-6xl text-[#F0E6D2] leading-none">
                HACKATHON WINS
              </h2>
            </div>

            <div className="space-y-12">
              {HACKATHON_GALLERIES.map((h) => (
                <div
                  key={h.id}
                  className="paper-surface rounded-[24px] p-6 sm:p-8 text-[#16130F] border border-[#16130F]/18 shadow-[0_22px_50px_rgba(14,12,10,0.25)]"
                >
                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-[#144536] text-[#F0E6D2] font-code text-[11px] uppercase tracking-wider font-semibold mb-2">
                        {h.rank}
                      </span>
                      <h3 className="font-display text-4xl text-[#16130F] leading-none">
                        {h.name}
                      </h3>
                      <p className="font-code text-xs text-[#5D584E] mt-1">{h.location}</p>
                    </div>
                    <p className="text-sm text-[#5D584E] max-w-md leading-relaxed">
                      {h.summary}
                    </p>
                  </div>

                  <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {h.photos.map((photo) => (
                      <figure
                        key={photo.src}
                        className="bg-[#F4F3EF] p-1.5 pb-6 rounded-[10px] border border-[#16130F]/12 shadow-sm hover:-translate-y-1 transition-transform"
                      >
                        <img
                          src={photo.src}
                          alt={photo.caption}
                          className="w-full aspect-[4/3] object-cover rounded-[6px]"
                        />
                        <figcaption className="font-code text-[10px] text-[#5D584E] text-center mt-2 truncate px-1">
                          {photo.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. TECHNICAL ARSENAL & CERTIFICATIONS — Coconut Paper */}
        <section
          id="skills"
          className="page-card grid-coconut text-[#16130F] px-6 sm:px-10 md:px-14 lg:px-16 py-16 sm:py-22"
        >
          <div className="max-w-[1160px] mx-auto space-y-20">
            {/* Skills */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div className="flex items-center gap-4">
                  <span className="w-11 h-11 rounded-full bg-[#16130F] text-[#F0E6D2] font-code text-sm font-bold flex items-center justify-center shrink-0">
                    03
                  </span>
                  <div>
                    <p className="font-code text-[11px] uppercase tracking-[0.2em] text-[#144536] font-semibold mb-1">
                      Core Capabilities
                    </p>
                    <h2 className="font-display text-4xl sm:text-6xl text-[#16130F] leading-none">
                      TECHNICAL ARSENAL
                    </h2>
                  </div>
                </div>
                <Link
                  to="/tech-stack"
                  className="inline-flex items-center gap-1.5 font-code text-xs font-bold uppercase tracking-wider text-[#144536] hover:underline w-fit"
                >
                  Full stack &amp; live stats <FiArrowUpRight size={14} />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {SKILL_CATEGORIES.map((group, idx) => {
                  const meta = SKILL_GROUP_META[group.title] || {
                    icon: FiCode,
                    caption: 'Production tooling',
                    dark: false,
                  };
                  const GroupIcon = meta.icon;
                  const isDark = meta.dark;

                  return (
                    <article
                      key={group.title}
                      className={`rounded-[22px] p-6 sm:p-7 border transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${
                        isDark
                          ? 'bg-[#0A1411] text-[#F0E6D2] border-[#144536] shadow-[0_18px_40px_rgba(10,20,17,0.22)]'
                          : 'bg-[#F4F3EF] text-[#16130F] border-[#16130F]/12 shadow-[0_10px_28px_rgba(10,20,17,0.06)] hover:border-[#144536]/55 hover:shadow-[0_18px_38px_rgba(10,20,17,0.12)]'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-5 pb-4 border-b border-current/10">
                          <div className="flex items-center gap-3.5 min-w-0">
                            <span
                              className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                                isDark
                                  ? 'bg-[#E8C24A] text-[#0A1411]'
                                  : 'bg-[#144536] text-[#E8C24A]'
                              }`}
                            >
                              <GroupIcon size={20} />
                            </span>
                            <div className="min-w-0">
                              <h3
                                className={`font-display text-2xl sm:text-[28px] leading-none tracking-[0.02em] ${
                                  isDark ? 'text-[#F0E6D2]' : 'text-[#16130F]'
                                }`}
                              >
                                {group.title}
                              </h3>
                              <p
                                className={`text-xs mt-1 truncate ${
                                  isDark ? 'text-[#C2B49B]' : 'text-[#5D584E]'
                                }`}
                              >
                                {meta.caption}
                              </p>
                            </div>
                          </div>
                          <span
                            className={`font-code text-[10.5px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                              isDark
                                ? 'bg-[#101E19] text-[#E8C24A] border border-[#F0E6D2]/12'
                                : 'bg-[#E9E6DD] text-[#144536]'
                            }`}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {group.items.map((item) => {
                            const TechIcon = TECH_ICONS[item];
                            return (
                              <span
                                key={item}
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-code text-[11.5px] font-semibold transition-colors ${
                                  isDark
                                    ? 'bg-[#101E19] text-[#F0E6D2] border border-[#F0E6D2]/12 hover:border-[#E8C24A]/60'
                                    : 'bg-white text-[#16130F] border border-[#16130F]/10 hover:border-[#144536]/45'
                                }`}
                              >
                                {TechIcon && (
                                  <TechIcon
                                    size={13}
                                    className={isDark ? 'text-[#E8C24A] shrink-0' : 'text-[#144536] shrink-0'}
                                  />
                                )}
                                <span>{item}</span>
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      <div
                        className={`mt-6 pt-3 border-t flex items-center justify-between font-code text-[10px] uppercase tracking-[0.14em] ${
                          isDark
                            ? 'border-[#F0E6D2]/10 text-[#C2B49B]'
                            : 'border-[#16130F]/8 text-[#5D584E]'
                        }`}
                      >
                        <span>{group.items.length} technologies</span>
                        <span className={isDark ? 'text-[#E8C24A]' : 'text-[#144536]'}>
                          ● Active
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Certifications */}
            <div id="certificates">
              <div className="flex items-center gap-4 mb-10">
                <span className="w-11 h-11 rounded-full bg-[#E8C24A] text-[#16130F] font-code text-sm font-bold flex items-center justify-center shrink-0">
                  04
                </span>
                <h2 className="font-display text-4xl sm:text-6xl text-[#16130F] leading-none">
                  CERTIFICATIONS
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {CERTIFICATES.map((cert) => (
                  <button
                    key={cert.name}
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="bg-[#F4F3EF] text-left rounded-[16px] p-3 border border-[#16130F]/12 hover:border-[#144536] hover:-translate-y-1 transition-all flex flex-col cursor-pointer"
                  >
                    <div className="w-full aspect-[4/3] rounded-[10px] overflow-hidden bg-[#E9E6DD] mb-3">
                      <img
                        src={cert.image}
                        alt={cert.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="font-code text-[10px] uppercase tracking-wider text-[#144536] font-semibold mb-1">
                      {cert.issuer} · {cert.date}
                    </p>
                    <h3 className="font-bold text-sm text-[#16130F] leading-snug">
                      {cert.name}
                    </h3>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ContactBand />
        <SiteFooter />
      </div>

      {/* Certificate Zoom Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-8"
          >
            <div
              className="absolute inset-0 bg-[#0A1411]/80 backdrop-blur-xs"
              onClick={() => setSelectedCert(null)}
            />
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="relative z-10 w-full max-w-4xl bg-[#F4F3EF] text-[#16130F] rounded-[24px] p-5 sm:p-8 border border-[#16130F]/15 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#16130F] text-[#F0E6D2] flex items-center justify-center hover:bg-[#144536] transition-colors"
              >
                <FiX size={18} />
              </button>

              <div className="md:col-span-7 bg-[#E9E6DD] rounded-[14px] p-3">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.name}
                  className="w-full max-h-[60vh] object-contain rounded-[8px]"
                />
              </div>

              <div className="md:col-span-5 pr-2">
                <div className="inline-flex items-center gap-2 font-code text-xs uppercase tracking-wider text-[#144536] font-semibold mb-3">
                  <FiAward size={15} /> {selectedCert.issuer}
                </div>
                <h3 className="font-display text-3xl sm:text-4xl text-[#16130F] leading-[0.95] mb-3">
                  {selectedCert.name}
                </h3>
                <p className="font-code text-xs text-[#5D584E] mb-4">
                  Issued: {selectedCert.date}
                </p>
                <p className="text-sm text-[#5D584E] leading-relaxed">
                  {selectedCert.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AboutPage;
