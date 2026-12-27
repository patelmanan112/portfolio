import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiLeetcode, SiGmail } from 'react-icons/si';
import { PROFILE } from '../data/portfolioData';

const SOCIAL_LINKS = [
  {
    icon: FaGithub,
    href: PROFILE.githubUrl,
    label: 'GitHub',
    hoverClass: 'hover:text-white hover:border-white',
  },
  {
    icon: FaLinkedin,
    href: PROFILE.linkedinUrl,
    label: 'LinkedIn',
    hoverClass: 'hover:text-[#0A66C2] hover:border-[#0A66C2]',
  },
  {
    icon: FaYoutube,
    href: PROFILE.youtubeUrl,
    label: 'YouTube',
    hoverClass: 'hover:text-[#FF0000] hover:border-[#FF0000]',
  },
  {
    icon: FaXTwitter,
    href: PROFILE.xUrl,
    label: 'X',
    hoverClass: 'hover:text-white hover:border-white',
  },
  {
    icon: SiLeetcode,
    href: PROFILE.leetcodeUrl,
    label: 'LeetCode',
    hoverClass: 'hover:text-[#FFA116] hover:border-[#FFA116]',
  },
  {
    icon: SiGmail,
    href: `mailto:${PROFILE.email}`,
    label: 'Email',
    hoverClass: 'hover:text-[#EA4335] hover:border-[#EA4335]',
  },
];

const SiteFooter = () => {
  return (
    <footer className="bg-[#0A1411] border-t border-[#F0E6D2]/10 px-6 sm:px-10 md:px-14 lg:px-16 py-7 text-[#C2B49B]">
      <div className="max-w-[1320px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <nav className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 font-display text-base tracking-[0.06em] text-[#F0E6D2]/85" aria-label="Footer navigation">
            <Link to="/work" className="hover:text-[#E8C24A] transition-colors">
              PROJECTS
            </Link>
            <Link to="/work?filter=Practice%20%26%20Design" className="hover:text-[#E8C24A] transition-colors">
              ARCHIVE
            </Link>
            <Link to="/tech-stack" className="hover:text-[#E8C24A] transition-colors">
              TECH STACK
            </Link>
            <Link to="/certificates" className="hover:text-[#E8C24A] transition-colors">
              CERTIFICATES
            </Link>
            <Link to="/about" className="hover:text-[#E8C24A] transition-colors">
              ABOUT
            </Link>
            <Link to="/resume" className="hover:text-[#E8C24A] transition-colors">
              RÉSUMÉ
            </Link>
            <Link to="/contact" className="hover:text-[#E8C24A] transition-colors">
              HIRE ME
            </Link>
          </nav>
          <p className="font-code text-xs text-[#C2B49B]/80">
            Designed &amp; Built by Manan Patel © 2026 ·{' '}
            <a
              href={PROFILE.portfolioRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#E8C24A] transition-colors"
            >
              Source on GitHub
            </a>
          </p>
        </div>

        {/* Circular outlined social links matching older portfolio design */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
          {SOCIAL_LINKS.map(({ icon: Icon, href, label, hoverClass }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? '_self' : '_blank'}
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border border-[#F0E6D2]/25 text-[#C2B49B] text-[18px] sm:text-[20px] transition-all duration-300 ease-out hover:scale-110 hover:-translate-y-1 hover:shadow-lg ${hoverClass}`}
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
