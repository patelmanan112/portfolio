import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'PROJECTS', to: '/work' },
  { label: 'TECH STACK', to: '/tech-stack' },
  { label: 'ABOUT', to: '/about' },
  { label: 'RÉSUMÉ', to: '/resume' },
  { label: 'HIRE ME', to: '/contact' },
];

const Topbar = ({ tone = 'light' }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    if (menuOpen) window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const isOnDark = (tone === 'red' || tone === 'dark') && !scrolled;

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-[80] flex justify-center transition-all duration-300 pointer-events-none ${
          scrolled
            ? 'top-3 sm:top-4 px-4 sm:px-6'
            : 'top-4 sm:top-5 px-6 sm:px-10 md:px-14 lg:px-16'
        }`}
      >
        <div
          className={`pointer-events-auto w-full flex items-center justify-between rounded-full border transition-all duration-300 ease-out ${
            scrolled
              ? 'max-w-[900px] bg-[#F4F3EF]/95 backdrop-blur-md text-[#16130F] px-5 sm:px-7 py-2.5 sm:py-3 shadow-[0_14px_38px_rgba(14,12,10,0.28)] border-[#16130F]/10'
              : `max-w-[1360px] bg-transparent border-transparent shadow-none px-0 py-1.5 ${
                  isOnDark ? 'text-[#F0E6D2]' : 'text-[#16130F]'
                }`
          }`}
        >
          <Link
            to="/"
            className="font-display text-[22px] sm:text-[26px] tracking-[0.04em] leading-none hover:opacity-80 transition-opacity"
          >
            {PROFILE.name}
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-7 lg:gap-9"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((item) => {
              const active =
                location.pathname === item.to ||
                (item.to === '/work' && location.pathname.startsWith('/work/'));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative font-display text-[17px] tracking-[0.06em] leading-none transition-opacity ${
                    item.to === '/contact'
                      ? isOnDark
                        ? 'text-[#E8C24A] opacity-100 hover:opacity-85'
                        : 'text-[#144536] opacity-100 hover:opacity-80'
                      : active
                      ? 'opacity-100'
                      : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className={`absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full ${
                        isOnDark ? 'bg-[#E8C24A]' : 'bg-[#144536]'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors cursor-pointer ${
              isOnDark
                ? 'border-[#F0E6D2]/30 bg-[#0A1411]/25 text-[#F0E6D2]'
                : 'border-[#16130F]/15 bg-[#16130F]/5 text-[#16130F]'
            }`}
          >
            <FiMenu size={20} />
          </button>
        </div>
      </header>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <div
              className="absolute inset-0 bg-[#0A1411]/65 backdrop-blur-xs"
              onClick={() => setMenuOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="absolute top-0 right-0 bottom-0 w-[86%] max-w-[360px] bg-[#0A1411] text-[#F0E6D2] flex flex-col justify-between p-7 shadow-2xl border-l border-[#F0E6D2]/10"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#F0E6D2]/12">
                  <span className="font-display text-2xl tracking-[0.04em]">
                    {PROFILE.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="w-10 h-10 rounded-full border border-[#F0E6D2]/20 flex items-center justify-center hover:bg-[#F0E6D2]/10 transition-colors cursor-pointer"
                  >
                    <FiX size={20} />
                  </button>
                </div>

                <nav className="flex flex-col mt-4">
                  <Link
                    to="/"
                    onClick={() => setMenuOpen(false)}
                    className="font-display text-5xl py-4 border-b border-[#F0E6D2]/12 hover:text-[#E8C24A] transition-colors"
                  >
                    HOME
                  </Link>
                  {NAV_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className={`font-display text-5xl py-4 border-b border-[#F0E6D2]/12 hover:text-[#E8C24A] transition-colors ${
                        item.to === '/contact' ? 'text-[#E8C24A]' : ''
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="pt-6">
                <p className="font-code text-xs uppercase tracking-widest text-[#C2B49B] mb-2">
                  Get in touch
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-sm font-semibold text-[#F0E6D2] hover:text-[#E8C24A] transition-colors break-all"
                >
                  {PROFILE.email}
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Topbar;
