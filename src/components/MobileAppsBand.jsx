import { Link } from 'react-router-dom';
import {
  FiArrowUpRight,
  FiDownload,
  FiGithub,
  FiPlay,
  FiSmartphone,
} from 'react-icons/fi';
import { MOBILE_APPS } from '../data/portfolioData';
import ProjectPreview from './ProjectPreview';

const HIGHLIGHTS = {
  'kisan-dost': [
    'AI crop disease detection & weather insights',
    'Agricultural marketplace & expense tracker',
    'Fertilizer calculator with multilingual UI',
    'Packaged for Android via Capacitor',
  ],
  foodsaver: [
    'Role-based dashboards for kitchens & NGOs',
    'Geolocation discovery & real-time claiming',
    'Food safety info & secure PIN/QR handoffs',
    'Environmental impact statistics view',
  ],
};

const MobileAppsBand = () => {
  return (
    <section
      id="mobile-apps"
      aria-labelledby="mobile-apps-heading"
      className="page-card grid-coconut text-[#16130F] px-6 sm:px-10 md:px-14 lg:px-16 py-16 sm:py-24"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#16130F]/12 mb-12">
          <div>
            <p className="font-code text-xs uppercase tracking-[0.2em] text-[#144536] font-semibold mb-2 inline-flex items-center gap-2">
              <FiSmartphone size={14} /> Cross-Platform Mobile Engineering
            </p>
            <h2
              id="mobile-apps-heading"
              className="font-display text-[clamp(2.8rem,6vw,5rem)] leading-[0.9] text-[#16130F]"
            >
              MOBILE <span className="text-[#144536]">APPS</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#5D584E] max-w-md leading-relaxed">
            Two field-oriented mobile products built with Capacitor and React Native + Expo — designed for real-world usability on smartphones.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {MOBILE_APPS.map((app) => (
            <article
              key={app.slug}
              className="paper-surface rounded-[26px] p-6 sm:p-8 border border-[#16130F]/15 shadow-[0_18px_44px_rgba(10,20,17,0.09)] flex flex-col justify-between group"
            >
              <div className="relative z-10">
                {/* Device Preview Frame (landscape bezel for Web+Mobile screenshot, portrait phone for native mobile) */}
                <div className="rounded-[18px] p-4 sm:p-5 mb-6 border border-[#16130F]/10 flex flex-col sm:flex-row items-center gap-5 bg-[#0A1411]">
                  {app.image ? (
                    <div className="w-full sm:w-[235px] aspect-[16/10] rounded-[16px] border-[4px] border-[#26342F] bg-[#0A1411] overflow-hidden shadow-2xl shrink-0 relative">
                      <ProjectPreview project={app} showBadge={false} />
                    </div>
                  ) : (
                    <div className="w-[180px] sm:w-[190px] aspect-[9/14] rounded-[26px] border-[5px] border-[#26342F] bg-[#0A1411] overflow-hidden shadow-2xl shrink-0 relative">
                      <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-12 h-1.5 rounded-full bg-[#26342F] z-20" />
                      <ProjectPreview project={app} showBadge={false} />
                    </div>
                  )}

                  <div className="flex-1 text-[#F0E6D2] w-full">
                    <span
                      className="inline-block px-3 py-1 rounded-full font-code text-[10px] uppercase tracking-wider font-bold mb-3"
                      style={{ backgroundColor: app.accentColor }}
                    >
                      {app.badge}
                    </span>
                    <h3 className="font-display text-3xl sm:text-4xl leading-[0.95] text-[#F0E6D2] mb-2">
                      {app.title}
                    </h3>
                    {app.previewLabel && (
                      <p className="text-xs text-[#C2B49B] font-code mb-3">
                        {app.previewLabel}
                      </p>
                    )}
                    <ul className="space-y-1.5">
                      {(HIGHLIGHTS[app.slug] || []).map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs text-[#F0E6D2]/90 leading-snug"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E8C24A] mt-1.5 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <p className="text-sm sm:text-[15px] text-[#5D584E] leading-relaxed mb-5">
                  {app.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {app.stack.split(' · ').map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-[#F4F3EF] border border-[#16130F]/12 font-code text-[11px] font-medium text-[#16130F]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 pt-5 border-t border-[#16130F]/12 flex flex-wrap items-center gap-3">
                {app.live && (
                  <a
                    href={app.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#144536] text-[#F0E6D2] font-code text-xs font-bold uppercase tracking-wider hover:bg-[#0A1411] transition-colors"
                  >
                    Live Web App <FiArrowUpRight size={14} />
                  </a>
                )}
                {app.demoVideo && (
                  <a
                    href={app.demoVideo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0A1411] text-[#F0E6D2] font-code text-xs font-bold uppercase tracking-wider hover:bg-[#144536] transition-colors"
                  >
                    <FiPlay size={13} /> Demo Video
                  </a>
                )}
                {app.apkUrl && (
                  <a
                    href={app.apkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#E8C24A] text-[#0A1411] font-code text-xs font-bold uppercase tracking-wider hover:bg-[#16130F] hover:text-[#F0E6D2] transition-colors"
                  >
                    <FiDownload size={13} /> Download APK
                  </a>
                )}
                {app.github && (
                  <a
                    href={app.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#16130F]/20 text-[#16130F] font-code text-xs font-bold uppercase tracking-wider hover:border-[#144536] hover:text-[#144536] transition-colors"
                  >
                    <FiGithub size={14} /> Source
                  </a>
                )}
                <Link
                  to={`/work/${app.slug}`}
                  className="ml-auto font-code text-xs font-bold uppercase tracking-wider text-[#144536] hover:underline"
                >
                  Details →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MobileAppsBand;
