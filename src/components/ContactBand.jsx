import { FaGithub, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import { FiArrowUpRight } from 'react-icons/fi';
import { PROFILE } from '../data/portfolioData';
import BusinessCardJson from './BusinessCardJson';
import WavyLink from './WavyLink';

const SOCIALS = [
  { label: 'LinkedIn', href: PROFILE.linkedinUrl, icon: FaLinkedin },
  { label: 'GitHub', href: PROFILE.githubUrl, icon: FaGithub },
  { label: 'LeetCode', href: PROFILE.leetcodeUrl, icon: SiLeetcode },
  { label: 'X', href: PROFILE.xUrl, icon: FaXTwitter },
  { label: 'YouTube', href: PROFILE.youtubeUrl, icon: FaYoutube },
];

const ContactBand = ({ id = 'contact' }) => {
  return (
    <section
      id={id}
      className="page-card grid-red text-[#F0E6D2] px-6 sm:px-10 md:px-14 lg:px-16 py-16 sm:py-20 md:py-24"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left CTA Column */}
        <div className="lg:col-span-6">
          <h2 className="font-display text-[clamp(2.8rem,5.8vw,5.2rem)] leading-[0.94] text-[#F0E6D2] mb-5">
            NEED A DEVELOPER TO SHIP YOUR NEXT PRODUCT?{' '}
            <span className="text-[#E8C24A]">TALK TO ME.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#F0E6D2]/88 font-medium max-w-md mb-8">
            {PROFILE.availability}
          </p>

          {/* Cream rounded-square social tiles */}
          <div className="flex flex-wrap items-center gap-3 mb-9">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="w-12 h-12 sm:w-13 sm:h-13 rounded-2xl bg-[#F0E6D2] text-[#16130F] flex items-center justify-center shadow-[0_8px_20px_rgba(14,12,10,0.22)] hover:-translate-y-1 hover:bg-[#E8C24A] transition-all duration-200"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>

          {/* Wavy Download Resume link */}
          <div className="flex flex-wrap items-center gap-7">
            <WavyLink
              to="/resume"
              waveColor="#E8C24A"
              className="font-display text-2xl sm:text-[26px] tracking-[0.04em] text-[#F0E6D2] hover:text-[#E8C24A] transition-colors"
            >
              VIEW RÉSUMÉ
              <FiArrowUpRight className="inline ml-1" size={20} />
            </WavyLink>

            <WavyLink
              to="/contact"
              waveColor="#F0E6D2"
              className="font-code text-xs uppercase tracking-[0.18em] text-[#F0E6D2]/90 hover:text-[#E8C24A] transition-colors"
            >
              Send a message / Hire me
            </WavyLink>
          </div>
        </div>

        {/* Right JSON Business Card */}
        <div className="lg:col-span-6 lg:pl-8">
          <BusinessCardJson tilted />
        </div>
      </div>
    </section>
  );
};

export default ContactBand;
