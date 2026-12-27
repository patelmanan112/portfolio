import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiAward, FiCalendar, FiExternalLink, FiSearch, FiX, FiArrowUpRight } from 'react-icons/fi';
import { MdVerified } from 'react-icons/md';
import { CERTIFICATES } from '../data/portfolioData';

const CertificatesBand = ({ isPageHeader = false }) => {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    document.body.style.overflow = selectedCert ? 'hidden' : '';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    if (selectedCert) window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert]);

  return (
    <>
      <section
        id="certificates"
        className={`page-card grid-red text-[#F0E6D2] px-6 sm:px-10 md:px-14 lg:px-16 ${
          isPageHeader ? 'pt-28 sm:pt-32 pb-16 sm:pb-24' : 'py-16 sm:py-22 border-t border-[#F0E6D2]/14'
        }`}
      >
        <div className="max-w-[1260px] mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-white/10 mb-10">
            <div>
              <p className="font-code text-xs uppercase tracking-[0.2em] text-[#E8C24A] font-semibold mb-2">
                Recognition &amp; Credentials
              </p>
              {isPageHeader ? (
                <h1 className="font-display text-[clamp(3.6rem,8vw,6.8rem)] leading-[0.88] text-[#F0E6D2]">
                  ALL <span className="text-[#E8C24A]">CERTIFICATES</span>
                </h1>
              ) : (
                <h2 className="font-display text-5xl sm:text-6xl leading-[0.9] text-[#F0E6D2]">
                  CERTIFICATIONS &amp; <span className="text-[#E8C24A]">AWARDS</span>
                </h2>
              )}
            </div>

            {!isPageHeader ? (
              <Link
                to="/certificates"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F0E6D2] text-[#16130F] font-code text-xs font-bold uppercase tracking-wider hover:bg-[#E8C24A] transition-colors w-fit"
              >
                View all ({CERTIFICATES.length}) <FiArrowUpRight size={15} />
              </Link>
            ) : (
              <span className="font-code text-xs uppercase tracking-widest text-[#C2B49B]">
                {CERTIFICATES.length} verified certificates
              </span>
            )}
          </div>

          {/* 4-column Responsive Certificate Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CERTIFICATES.map((cert) => (
              <button
                key={cert.name}
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="paper-surface group text-left rounded-[20px] border border-[#16130F]/16 p-3.5 shadow-[0_14px_34px_rgba(10,20,17,0.2)] hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"
              >
                <div className="relative z-10 w-full aspect-[4/3] rounded-[12px] overflow-hidden bg-[#F4F3EF] border border-[#16130F]/12 mb-3.5">
                  <img
                    src={cert.image}
                    alt={cert.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {cert.badge && (
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#0A1411]/90 font-code text-[10px] font-semibold text-[#E8C24A]">
                      {cert.badge}
                    </span>
                  )}
                  <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-[#0A1411]/85 text-[#F0E6D2] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <FiSearch size={14} />
                  </span>
                </div>

                <div className="relative z-10 flex flex-col flex-1 px-1">
                  <p className="font-code text-[10.5px] uppercase tracking-wider text-[#144536] font-bold mb-1">
                    {cert.issuer} · {cert.date}
                  </p>
                  <h3 className="font-bold text-[15px] text-[#16130F] leading-snug mb-1.5 group-hover:text-[#144536] transition-colors">
                    {cert.name}
                  </h3>
                  <p className="text-xs text-[#5D584E] line-clamp-2 leading-relaxed mt-auto">
                    {cert.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.name}
          >
            <div
              className="absolute inset-0 bg-[#0A1411]/85 backdrop-blur-xs"
              onClick={() => setSelectedCert(null)}
            />
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="relative z-10 w-full max-w-5xl rounded-[24px] bg-[#101E19] border border-white/12 text-[#F0E6D2] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[90vh]"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#0A1411]/80 border border-white/15 text-[#F0E6D2] flex items-center justify-center hover:bg-[#144536] transition-colors cursor-pointer"
              >
                <FiX size={18} />
              </button>

              <div className="md:col-span-7 bg-[#0A1411] p-5 sm:p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-white/10">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.name}
                  className="w-full max-h-[65vh] object-contain rounded-xl shadow-2xl"
                />
              </div>

              <div className="md:col-span-5 p-6 sm:p-9 flex flex-col justify-center overflow-y-auto">
                <div className="inline-flex items-center gap-2 font-code text-xs uppercase tracking-wider text-[#E8C24A] font-semibold mb-3">
                  <FiAward size={16} />
                  <span>{selectedCert.issuer}</span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl text-[#F0E6D2] leading-[0.95] mb-6">
                  {selectedCert.name}
                </h3>

                <div className="flex flex-wrap gap-6 mb-6 text-sm">
                  <div>
                    <p className="font-code text-[10px] uppercase tracking-widest text-[#C2B49B] mb-1">
                      Issue Date
                    </p>
                    <p className="inline-flex items-center gap-1.5 font-semibold text-[#F0E6D2]">
                      <FiCalendar className="text-[#E8C24A]" size={14} />
                      {selectedCert.date}
                    </p>
                  </div>
                  <div>
                    <p className="font-code text-[10px] uppercase tracking-widest text-[#C2B49B] mb-1">
                      Status
                    </p>
                    <p className="inline-flex items-center gap-1.5 font-semibold text-[#E8C24A]">
                      <MdVerified size={16} />
                      Verified Credential
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#C2B49B] leading-relaxed mb-8">
                  {selectedCert.description}
                </p>

                <a
                  href={selectedCert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#144536] hover:bg-[#1D5E4A] text-[#F0E6D2] font-display text-xl tracking-[0.05em] transition-colors w-full sm:w-fit"
                >
                  OPEN FULL IMAGE <FiExternalLink size={16} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CertificatesBand;
