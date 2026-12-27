import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiLayers, FiCpu, FiSmartphone, FiGlobe } from 'react-icons/fi';
import { SERVICES } from '../data/portfolioData';

const ICONS = [FiGlobe, FiLayers, FiCpu, FiSmartphone];

const ServicesBand = () => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="page-card grid-coconut text-[#16130F] px-6 sm:px-10 md:px-14 lg:px-16 py-16 sm:py-22"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#16130F]/12 mb-10">
          <div>
            <p className="font-code text-xs uppercase tracking-[0.2em] text-[#144536] font-semibold mb-2">
              How I Can Help
            </p>
            <h2
              id="services-heading"
              className="font-display text-[clamp(2.8rem,5.5vw,4.8rem)] leading-[0.9] text-[#16130F]"
            >
              BUILT FOR <span className="text-[#144536]">REAL BUSINESSES</span>
            </h2>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#16130F] text-[#F0E6D2] font-code text-xs font-bold uppercase tracking-wider hover:bg-[#144536] transition-colors w-fit shrink-0"
          >
            Start a project <FiArrowUpRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((service, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <article
                key={service.num}
                className="paper-surface rounded-[20px] p-6 border border-[#16130F]/14 flex flex-col justify-between hover:-translate-y-1 hover:border-[#144536] transition-all duration-300"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-11 h-11 rounded-2xl bg-[#144536] text-[#E8C24A] flex items-center justify-center">
                      <Icon size={20} />
                    </span>
                    <span className="font-code text-xs font-bold text-[#5D584E]">
                      {service.num}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl text-[#16130F] leading-[0.95] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#5D584E] leading-relaxed mb-5">
                    {service.summary}
                  </p>
                </div>

                <ul className="relative z-10 pt-4 border-t border-[#16130F]/10 space-y-1.5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 font-code text-[11px] text-[#16130F]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#144536] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesBand;
