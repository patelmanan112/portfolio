import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { FiArrowUpRight, FiFileText, FiMail } from 'react-icons/fi';
import {
  HERO_STICKY_NOTES,
  PROFILE,
  TOOLKIT_ITEMS,
} from '../data/portfolioData';
import Topbar from '../components/Topbar';
import HeroDeck from '../components/HeroDeck';
import LoomMarquee from '../components/LoomMarquee';
import ServicesBand from '../components/ServicesBand';
import FeaturedWorkBand from '../components/FeaturedWorkBand';
import MobileAppsBand from '../components/MobileAppsBand';
import WinsDeck from '../components/WinsDeck';
import { LeetCodeAnalyticsBand } from '../components/AnalyticsBands';
import CertificatesBand from '../components/CertificatesBand';
import PhotoTrailBand from '../components/PhotoTrailBand';
import ContactBand from '../components/ContactBand';
import SiteFooter from '../components/SiteFooter';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/*';

function useScrambleRole(roles) {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState(roles[0]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const cycle = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => window.clearInterval(cycle);
  }, [roles]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const target = roles[index];
    let frame = 0;
    const totalFrames = 14;

    const timer = window.setInterval(() => {
      frame += 1;
      const revealed = Math.floor((frame / totalFrames) * target.length);
      const nextText = target
        .split('')
        .map((ch, i) => {
          if (ch === ' ' || ch === '&') return ch;
          if (i < revealed) return ch;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');
      setDisplay(nextText);

      if (frame >= totalFrames) {
        setDisplay(target);
        window.clearInterval(timer);
      }
    }, 30);

    return () => window.clearInterval(timer);
  }, [index, roles]);

  return display;
}

const HomePage = () => {
  const roleLabel = useScrambleRole(PROFILE.roleCycle);

  return (
    <>
      <Helmet>
        <title>Manan Patel | Full-Stack Developer, Mobile Apps &amp; AI Integrations</title>
        <meta
          name="description"
          content="I build modern business websites, SaaS products, AI integrations and mobile apps. Portfolio of Manan Patel — based in Gujarat, India."
        />
      </Helmet>

      <Topbar tone="red" />

      <div className="hoarding-shell">
        {/* 1. HERO BAND — Deep Forest Emerald + 56px Architectural Grid */}
        <section className="page-card grid-red text-[#F0E6D2] px-6 sm:px-10 md:px-14 lg:px-16 pt-28 sm:pt-32 pb-16 sm:pb-20 md:pb-24 min-h-screen flex items-center">
          <div className="max-w-[1320px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6 flex flex-col items-start">
              {/* Role Scramble Badge + Portrait Avatar Stamp */}
              <div className="flex items-center gap-3.5 mb-7 flex-wrap">
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0A1411] text-[#F0E6D2] font-code text-[11px] sm:text-xs font-semibold tracking-[0.14em] shadow-[0_10px_24px_rgba(14,12,10,0.28)]">
                  <span className="w-2 h-2 rounded-full bg-[#E8C24A]" />
                  <span>{roleLabel}</span>
                </div>
                <div className="flex items-center gap-2 px-2 py-1 pr-3.5 rounded-full bg-[#F0E6D2] text-[#16130F] shadow-[0_8px_18px_rgba(14,12,10,0.24)] border border-[#16130F]/15">
                  <img
                    src={PROFILE.profileImage}
                    alt="Manan Patel"
                    className="w-8 h-8 rounded-full object-cover object-top bg-[#0A1411]"
                  />
                  <span className="font-code text-[10.5px] font-bold uppercase tracking-wider">
                    Available · Remote
                  </span>
                </div>
              </div>

              {/* Figma Selection Box wrapping Giant Staatliches H1 */}
              <div className="relative inline-block border-[1.5px] border-[#F0E6D2]/80 px-4 sm:px-6 pt-3 pb-2 mb-7">
                <span className="absolute -top-[5px] -left-[5px] w-2.5 h-2.5 bg-[#F0E6D2] border border-[#144536]" />
                <span className="absolute -top-[5px] -right-[5px] w-2.5 h-2.5 bg-[#F0E6D2] border border-[#144536]" />
                <span className="absolute -bottom-[5px] -left-[5px] w-2.5 h-2.5 bg-[#F0E6D2] border border-[#144536]" />
                <span className="absolute -bottom-[5px] -right-[5px] w-2.5 h-2.5 bg-[#F0E6D2] border border-[#144536]" />

                <span className="hidden sm:inline-block absolute -top-6 left-0 px-2 py-0.5 rounded bg-[#E8C24A] text-[#0A1411] font-code text-[10px] font-bold tracking-wider">
                  {PROFILE.location}
                </span>

                <svg
                  className="hidden sm:block absolute -bottom-7 -right-6 w-7 h-7 drop-shadow-md"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 3L19 11L12.5 13L9.5 20L4 3Z"
                    fill="#E8C24A"
                    stroke="#0A1411"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>

                <h1 className="font-display text-[clamp(3.8rem,8.8vw,7.4rem)] leading-[0.86] text-[#F0E6D2] tracking-[0.02em]">
                  {PROFILE.firstName}
                  <br />
                  {PROFILE.lastName}
                </h1>
              </div>

              {/* Exact Value Proposition */}
              <p className="text-[19px] sm:text-[23px] leading-[1.6] font-semibold text-[#F0E6D2] max-w-2xl mb-8">
                I build modern business websites,
                <br className="hidden sm:block" />{' '}
                <span className="marker-sweep">
                  SaaS products, AI integrations
                </span>{' '}
                and mobile apps.
              </p>

              {/* Prominent CTAs: Hire Me, View Projects, View Résumé */}
              <div className="flex flex-wrap items-center gap-3 mb-10">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#E8C24A] text-[#0A1411] font-display text-xl sm:text-[22px] tracking-[0.05em] shadow-[0_12px_28px_rgba(10,20,17,0.34)] hover:bg-[#F0E6D2] hover:-translate-y-0.5 transition-all"
                >
                  <FiMail size={18} /> HIRE ME
                </Link>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0A1411] text-[#F0E6D2] font-display text-xl sm:text-[22px] tracking-[0.05em] border border-[#F0E6D2]/20 hover:border-[#E8C24A] hover:text-[#E8C24A] hover:-translate-y-0.5 transition-all"
                >
                  VIEW PROJECTS <FiArrowUpRight size={18} />
                </a>
                <Link
                  to="/resume"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#F0E6D2]/40 text-[#F0E6D2] font-code text-xs font-bold uppercase tracking-wider hover:bg-[#F0E6D2] hover:text-[#0A1411] transition-all"
                >
                  <FiFileText size={14} /> View Résumé
                </Link>
              </div>

              {/* 3 Taped KPI Sticky Notes (Strictly Factual) */}
              <div className="grid grid-cols-3 gap-3 sm:gap-5 w-full max-w-[500px] pt-2">
                {HERO_STICKY_NOTES.map((note) => (
                  <div
                    key={note.id}
                    style={{ transform: `rotate(${note.rotate})` }}
                    className="paper-surface relative rounded-[10px] px-3 sm:px-4 pt-6 pb-4 border border-[#16130F]/15 shadow-[0_14px_26px_rgba(14,12,10,0.24)] hover:rotate-0 hover:-translate-y-1 transition-transform duration-300"
                  >
                    <span
                      style={{ transform: `translateX(-50%) rotate(${note.tapeRotate})` }}
                      className="masking-tape absolute -top-3 left-1/2 w-12 sm:w-14 h-5 rounded-[2px] z-20"
                      aria-hidden="true"
                    />
                    <div className="relative z-10">
                      <p className="font-display text-3xl sm:text-[42px] leading-none text-[#16130F] mb-1">
                        {note.value}
                      </p>
                      <p className="text-[11px] sm:text-xs font-semibold leading-snug text-[#5D584E]">
                        {note.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column — Interactive Stacked Flagship Case Study Deck */}
            <div className="lg:col-span-6 w-full pt-4 lg:pt-0">
              <HeroDeck />
            </div>
          </div>
        </section>

        {/* 2. TOOLKIT LOOM MARQUEE */}
        <LoomMarquee eyebrow="CORE STACK & TECHNOLOGIES" items={TOOLKIT_ITEMS} />

        {/* 3. FREELANCE SERVICES */}
        <ServicesBand />

        {/* 4. FILTERABLE FEATURED PROJECTS */}
        <FeaturedWorkBand />

        {/* 5. DEDICATED MOBILE APPS SECTION (KisanDost & FoodSaver) */}
        <MobileAppsBand />

        {/* 6. UNOBTRUSIVE ACHIEVEMENTS & PODIUM DECK */}
        <WinsDeck />

        {/* 7. CERTIFICATIONS & AWARDS */}
        <CertificatesBand />

        {/* 8. LIVE LEETCODE ANALYTICS */}
        <LeetCodeAnalyticsBand />

        {/* 9. HUMAN STORY & PHOTO TRAIL */}
        <PhotoTrailBand />

        {/* 10. CONTACT CTA & JSON BUSINESS CARD */}
        <ContactBand />

        {/* 11. FOOTER */}
        <SiteFooter />
      </div>
    </>
  );
};

export default HomePage;
