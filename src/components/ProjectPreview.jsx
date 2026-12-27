import {
  FiGift,
  FiFileText,
  FiMic,
  FiSearch,
  FiDatabase,
  FiCpu,
  FiMapPin,
  FiSmartphone,
  FiCheckSquare,
  FiCompass,
  FiShoppingBag,
  FiGrid,
  FiBarChart2,
  FiCode,
} from 'react-icons/fi';

const ChromeBar = ({ label, accent = '#E8C24A' }) => (
  <div className="flex items-center justify-between px-3 py-2 border-b border-[#F0E6D2]/10 bg-[#070E0C]/80">
    <div className="flex items-center gap-1.5">
      <span className="w-2 h-2 rounded-full bg-[#E05A47]/80" />
      <span className="w-2 h-2 rounded-full bg-[#E8C24A]/80" />
      <span className="w-2 h-2 rounded-full bg-[#4ADE80]/70" />
    </div>
    <span
      className="font-code text-[9px] uppercase tracking-[0.16em] truncate max-w-[65%]"
      style={{ color: accent }}
    >
      {label}
    </span>
    <span className="w-8" />
  </div>
);

const IllustrationScene = ({ previewKey }) => {
  switch (previewKey) {
    case 'kraft-gifting':
      return (
        <div className="w-full h-full flex flex-col bg-gradient-to-br from-[#1C1210] via-[#120D0B] to-[#0A1411] text-[#F0E6D2]">
          <ChromeBar label="kraftgiftingandco.com" accent="#F2B8A2" />
          <div className="flex-1 p-4 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-display text-xl sm:text-2xl leading-none tracking-wide text-[#F0E6D2]">
                  CURATED CORPORATE HAMPERS
                </p>
                <p className="font-code text-[9px] text-[#C2B49B] mt-1">
                  Catalog · Categories · Custom Inquiry
                </p>
              </div>
              <span className="w-8 h-8 rounded-lg bg-[#9E3219] flex items-center justify-center shrink-0">
                <FiGift size={15} />
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['Executive', 'Festive', 'Onboarding'].map((cat, idx) => (
                <div
                  key={cat}
                  className="rounded-lg bg-[#F0E6D2]/[0.06] border border-[#F0E6D2]/12 p-2.5 flex flex-col gap-1.5"
                >
                  <div
                    className="h-8 rounded-md"
                    style={{
                      background:
                        idx === 0
                          ? 'linear-gradient(135deg, #9E3219, #C95B3E)'
                          : idx === 1
                          ? 'linear-gradient(135deg, #B88628, #E8C24A)'
                          : 'linear-gradient(135deg, #144536, #2A8A6B)',
                    }}
                  />
                  <span className="font-code text-[9px] text-[#F0E6D2]/90 truncate">
                    {cat}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 pt-1">
              <span className="px-2.5 py-1 rounded-full bg-[#F0E6D2] text-[#16130F] font-code text-[9px] font-bold">
                Request Quote
              </span>
              <span className="px-2.5 py-1 rounded-full border border-[#F0E6D2]/20 font-code text-[9px] text-[#C2B49B]">
                Browse Catalog
              </span>
            </div>
          </div>
        </div>
      );

    case 'briefready':
      return (
        <div className="w-full h-full flex flex-col bg-gradient-to-br from-[#0E1F1A] via-[#0B1713] to-[#0A1411] text-[#F0E6D2]">
          <ChromeBar label="BriefReady · AI Scoping Flow" accent="#7AE2B5" />
          <div className="flex-1 p-4 flex flex-col justify-between gap-3">
            <div className="grid grid-cols-12 gap-2.5 items-stretch flex-1">
              <div className="col-span-5 rounded-lg bg-[#F0E6D2]/[0.05] border border-[#F0E6D2]/12 p-2.5 flex flex-col gap-2">
                <span className="inline-flex items-center gap-1 font-code text-[9px] text-[#7AE2B5]">
                  <FiMic size={11} /> Input
                </span>
                <div className="space-y-1.5">
                  <div className="h-2 rounded bg-[#F0E6D2]/25 w-11/12" />
                  <div className="h-2 rounded bg-[#F0E6D2]/15 w-9/12" />
                  <div className="h-2 rounded bg-[#E8C24A]/35 w-10/12" />
                </div>
                <span className="mt-auto font-code text-[8px] text-[#C2B49B]">
                  Whisper + Gemini
                </span>
              </div>
              <div className="col-span-2 flex items-center justify-center">
                <span className="font-code text-xs text-[#E8C24A]">→</span>
              </div>
              <div className="col-span-5 rounded-lg bg-[#144536]/35 border border-[#7AE2B5]/30 p-2.5 flex flex-col gap-1.5">
                <span className="inline-flex items-center gap-1 font-code text-[9px] text-[#E8C24A]">
                  <FiFileText size={11} /> Brief
                </span>
                <div className="text-[9px] font-code text-[#F0E6D2]/85 flex items-center gap-1">
                  <FiCheckSquare size={9} className="text-[#7AE2B5]" /> Scope items
                </div>
                <div className="text-[9px] font-code text-[#F0E6D2]/85 flex items-center gap-1">
                  <FiCheckSquare size={9} className="text-[#E8C24A]" /> Open questions
                </div>
                <div className="text-[9px] font-code text-[#F0E6D2]/85 flex items-center gap-1">
                  <FiCheckSquare size={9} className="text-[#7AE2B5]" /> Export doc
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between font-code text-[9px] text-[#C2B49B] border-t border-[#F0E6D2]/10 pt-2">
              <span>Ambiguity Detection</span>
              <span className="text-[#E8C24A]">Change Tracking</span>
            </div>
          </div>
        </div>
      );

    case 'recalliq':
      return (
        <div className="w-full h-full flex flex-col bg-gradient-to-br from-[#0F1633] via-[#0B1226] to-[#0A1411] text-[#F0E6D2]">
          <ChromeBar label="RecallIQ · RAG Knowledge Graph" accent="#9BB0FF" />
          <div className="flex-1 p-4 flex flex-col justify-between gap-2.5">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F0E6D2]/[0.06] border border-[#9BB0FF]/25">
              <FiSearch size={12} className="text-[#9BB0FF]" />
              <span className="font-code text-[9.5px] text-[#F0E6D2]/80 truncate">
                Ask across GitHub, Slack, Notion &amp; docs…
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {['GitHub', 'Slack', 'Notion', 'Notes'].map((src) => (
                <div
                  key={src}
                  className="rounded-md bg-[#2537D8]/25 border border-[#9BB0FF]/25 py-2 text-center font-code text-[9px] text-[#DCE4FF]"
                >
                  {src}
                </div>
              ))}
            </div>
            <div className="rounded-lg bg-[#F0E6D2]/[0.05] border border-[#F0E6D2]/12 p-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FiDatabase size={14} className="text-[#E8C24A]" />
                <div>
                  <p className="font-code text-[9.5px] text-[#F0E6D2]">
                    Vector Retrieval · Qdrant
                  </p>
                  <p className="font-code text-[8px] text-[#C2B49B]">
                    Context-aware, evidence-backed answers
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-[#2537D8] font-code text-[8px] font-bold">
                RAG
              </span>
            </div>
          </div>
        </div>
      );

    case 'nexus-api':
      return (
        <div className="w-full h-full flex flex-col bg-gradient-to-br from-[#0A2026] via-[#09181C] to-[#0A1411] text-[#F0E6D2]">
          <ChromeBar label="NexusAPI · x402 Gateway" accent="#6CD4E8" />
          <div className="flex-1 p-4 flex flex-col justify-between gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-[#0F6B7E] flex items-center justify-center">
                  <FiCpu size={15} />
                </span>
                <div>
                  <p className="font-display text-lg leading-none tracking-wide">
                    AI AGENT MARKETPLACE
                  </p>
                  <p className="font-code text-[8.5px] text-[#C2B49B]">
                    Algorand TestNet · x402
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#E8C24A] text-[#0A1411] font-code text-[8.5px] font-bold">
                PAY/CALL
              </span>
            </div>
            <div className="space-y-1.5">
              {[
                { name: 'Discover & Compare APIs', tag: 'CATALOG' },
                { name: 'Usage-Based Budget Caps', tag: 'CONTROL' },
                { name: 'Auditable x402 Settlement', tag: 'ALGO' },
              ].map((row) => (
                <div
                  key={row.name}
                  className="flex items-center justify-between px-2.5 py-1.5 rounded-md bg-[#F0E6D2]/[0.05] border border-[#6CD4E8]/18 font-code text-[9px]"
                >
                  <span className="text-[#F0E6D2]/90 truncate">{row.name}</span>
                  <span className="text-[#6CD4E8] font-semibold shrink-0 ml-2">
                    {row.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'compscope':
      return (
        <div className="w-full h-full flex flex-col bg-gradient-to-br from-[#0F241D] via-[#0B1914] to-[#0A1411] text-[#F0E6D2]">
          <ChromeBar label="CompScope · Analytics UI" accent="#E8C24A" />
          <div className="flex-1 p-4 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <div className="flex gap-1.5 flex-wrap">
                {['Company', 'Role', 'Level', 'Location'].map((chip) => (
                  <span
                    key={chip}
                    className="px-2 py-0.5 rounded-full bg-[#F0E6D2]/[0.08] border border-[#F0E6D2]/12 font-code text-[8px] text-[#C2B49B]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <FiBarChart2 size={15} className="text-[#E8C24A] shrink-0" />
            </div>
            <div className="flex items-end gap-2 h-20 px-2 pb-1 border-b border-[#F0E6D2]/15">
              {[42, 68, 54, 86, 62, 94, 72].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm"
                  style={{
                    height: `${h}%`,
                    background:
                      i === 5
                        ? '#E8C24A'
                        : i % 2 === 0
                        ? '#1D5E4A'
                        : '#2A8A6B',
                    opacity: 0.9,
                  }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between font-code text-[8.5px] text-[#C2B49B]">
              <span>Illustrative chart shape (no real data)</span>
              <span className="text-[#7AE2B5]">Recharts</span>
            </div>
          </div>
        </div>
      );

    case 'wanderly':
      return (
        <div className="w-full h-full flex flex-col bg-gradient-to-br from-[#0E2028] via-[#0B171D] to-[#0A1411] text-[#F0E6D2]">
          <ChromeBar label="Wanderly · Trip Architecture" accent="#7ED3E6" />
          <div className="flex-1 p-4 flex flex-col justify-between gap-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-[#0F6B7E] flex items-center justify-center">
                  <FiCompass size={15} />
                </span>
                <div>
                  <p className="font-display text-lg leading-none">
                    ITINERARY &amp; BUDGET
                  </p>
                  <p className="font-code text-[8.5px] text-[#C2B49B]">
                    PostgreSQL · Prisma · Express
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-[#F0E6D2]/[0.05] border border-[#F0E6D2]/12 p-2.5">
                <p className="font-code text-[8.5px] text-[#E8C24A] uppercase mb-1">
                  My Role
                </p>
                <p className="font-code text-[9px] text-[#F0E6D2]/90 leading-snug">
                  Auth flows · Trip CRUD APIs · Prisma User/Trip models
                </p>
              </div>
              <div className="rounded-lg bg-[#F0E6D2]/[0.05] border border-[#F0E6D2]/12 p-2.5 flex flex-col justify-between">
                <p className="font-code text-[8.5px] text-[#7ED3E6] uppercase mb-1">
                  Modules
                </p>
                <p className="font-code text-[9px] text-[#C2B49B] leading-snug">
                  Itineraries · Budgets · Admin Analytics
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    case 'foodsaver':
      return (
        <div className="w-full h-full flex flex-col bg-gradient-to-br from-[#21120E] via-[#150E0C] to-[#0A1411] text-[#F0E6D2]">
          <ChromeBar label="FoodSaver · React Native + Expo" accent="#F2B8A2" />
          <div className="flex-1 p-4 flex items-center justify-center gap-4">
            <div className="w-24 h-full max-h-[142px] rounded-2xl border-2 border-[#F0E6D2]/30 bg-[#0A1411] p-2 flex flex-col justify-between shadow-lg">
              <div className="w-8 h-1 rounded-full bg-[#F0E6D2]/25 mx-auto" />
              <div className="space-y-1.5 my-auto">
                <div className="flex items-center gap-1 text-[8px] font-code text-[#E8C24A]">
                  <FiMapPin size={9} /> Nearby
                </div>
                <div className="h-6 rounded bg-[#9E3219]/40 border border-[#F2B8A2]/25" />
                <div className="h-6 rounded bg-[#144536]/50 border border-[#7AE2B5]/25" />
              </div>
              <div className="text-center font-code text-[7.5px] text-[#C2B49B]">
                Live Claim
              </div>
            </div>
            <div className="flex-1 space-y-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#9E3219] font-code text-[9px] font-bold">
                <FiSmartphone size={11} /> Mobile App
              </span>
              <p className="font-code text-[9.5px] text-[#F0E6D2]/90 leading-snug">
                Kitchen ↔ NGO surplus food routing
              </p>
              <div className="flex flex-wrap gap-1">
                {['PIN/QR Handoff', 'Geolocation', 'Food Safety'].map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded bg-[#F0E6D2]/[0.08] font-code text-[8px] text-[#C2B49B]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case 'ai-orbit':
      return (
        <div className="w-full h-full flex flex-col bg-gradient-to-br from-[#11192A] via-[#0B121E] to-[#0A1411] text-[#F0E6D2]">
          <ChromeBar label="AI Orbit · Directory" accent="#E8C24A" />
          <div className="flex-1 p-4 flex flex-col justify-between gap-2">
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#F0E6D2]/[0.06] border border-[#F0E6D2]/12">
              <FiSearch size={11} className="text-[#E8C24A]" />
              <span className="font-code text-[9px] text-[#C2B49B]">
                Search, filter &amp; paginate AI companies
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 flex-1">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="rounded-lg bg-[#F0E6D2]/[0.05] border border-[#F0E6D2]/10 p-2 flex flex-col justify-between"
                >
                  <div className="h-2 w-12 rounded bg-[#E8C24A]/55" />
                  <div className="h-1.5 w-full rounded bg-[#F0E6D2]/15 mt-1.5" />
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'unity-qr':
      return (
        <div className="w-full h-full flex flex-col bg-gradient-to-br from-[#10201C] via-[#0B1613] to-[#0A1411] text-[#F0E6D2]">
          <ChromeBar label="Unity A Live · QR Membership" accent="#7AE2B5" />
          <div className="flex-1 p-4 flex items-center gap-4">
            <div className="w-20 h-20 rounded-xl bg-[#F0E6D2] p-2 grid grid-cols-4 gap-1 shrink-0">
              {[1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1].map((v, i) => (
                <span
                  key={i}
                  className={`rounded-[2px] ${v ? 'bg-[#0A1411]' : 'bg-transparent'}`}
                />
              ))}
            </div>
            <div className="space-y-1.5">
              <p className="font-display text-xl leading-none text-[#F0E6D2]">
                DIGITAL ID &amp; QR
              </p>
              <p className="font-code text-[9px] text-[#C2B49B] leading-snug">
                Admin dashboard · PDF/PNG export · Cloudflare Workers + Hono + D1
              </p>
            </div>
          </div>
        </div>
      );

    case 'nextmart':
      return (
        <div className="w-full h-full flex flex-col bg-gradient-to-br from-[#14171D] to-[#0A1411] text-[#F0E6D2]">
          <ChromeBar label="NextMart · Practice Store" accent="#E8C24A" />
          <div className="flex-1 p-4 flex flex-col justify-between gap-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-display text-lg">
                <FiShoppingBag size={14} className="text-[#E8C24A]" /> E-COMMERCE UI
              </span>
              <span className="font-code text-[8.5px] text-[#C2B49B]">Next.js</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="rounded-lg bg-[#F0E6D2]/[0.06] border border-[#F0E6D2]/12 h-14"
                />
              ))}
            </div>
          </div>
        </div>
      );

    case 'lms-clone':
      return (
        <div className="w-full h-full flex flex-col bg-gradient-to-br from-[#101C20] to-[#0A1411] text-[#F0E6D2]">
          <ChromeBar label="CG LMS Clone · UI Practice" accent="#9BB0FF" />
          <div className="flex-1 p-4 flex flex-col justify-between gap-2">
            <div className="flex items-center gap-2 font-code text-[9px] text-[#9BB0FF]">
              <FiGrid size={12} /> Course Dashboard Layout
            </div>
            <div className="grid grid-cols-3 gap-2 flex-1">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="rounded-lg bg-[#F0E6D2]/[0.06] border border-[#F0E6D2]/10"
                />
              ))}
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="w-full h-full flex flex-col items-center justify-center bg-[#0A1411] text-[#C2B49B] gap-2 p-4">
          <FiCode size={24} className="text-[#E8C24A]" />
          <span className="font-code text-[10px] uppercase tracking-wider">
            Project Preview
          </span>
        </div>
      );
  }
};

const ProjectPreview = ({ project, className = '', showBadge = true }) => {
  if (project.image) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#0A1411] ${className}`}>
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        {showBadge && project.previewLabel && (
          <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded bg-[#0A1411]/82 backdrop-blur-xs border border-[#F0E6D2]/15 font-code text-[9px] uppercase tracking-wider text-[#F0E6D2]/90">
            {project.previewLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#0A1411] ${className}`}>
      <IllustrationScene previewKey={project.previewKey} />
      {showBadge && (
        <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-[#0A1411]/90 border border-[#F0E6D2]/20 font-code text-[8.5px] uppercase tracking-wider text-[#E8C24A]">
          {project.previewLabel || 'Illustration'}
        </span>
      )}
    </div>
  );
};

export default ProjectPreview;
