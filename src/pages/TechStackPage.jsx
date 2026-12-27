import { Helmet } from 'react-helmet';
import {
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaPython,
  FaDocker,
} from 'react-icons/fa';
import {
  SiC,
  SiCplusplus,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiPostman,
  SiVercel,
  SiNetlify,
  SiPrisma,
  SiFastapi,
  SiAlgorand,
  SiCloudflare,
  SiExpo,
  SiFramer,
} from 'react-icons/si';
import {
  TbApi,
  TbShieldLock,
  TbComponents,
  TbDeviceMobile,
  TbChartBar,
  TbBrain,
  TbMicrophone,
  TbDatabaseSearch,
  TbSparkles,
  TbFlame,
} from 'react-icons/tb';
import Topbar from '../components/Topbar';
import {
  GithubAnalyticsBand,
  LeetCodeAnalyticsBand,
} from '../components/AnalyticsBands';
import ContactBand from '../components/ContactBand';
import SiteFooter from '../components/SiteFooter';

const STACK_GROUPS = [
  {
    num: '01',
    title: 'Languages',
    caption: 'Core programming & web foundations',
    items: [
      { name: 'C', icon: SiC, color: '#5D6B7A' },
      { name: 'C++', icon: SiCplusplus, color: '#00599C' },
      { name: 'Python', icon: FaPython, color: '#3776AB' },
      { name: 'JavaScript (ES6+)', icon: FaJs, color: '#B59B00' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'HTML5', icon: FaHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6' },
    ],
  },
  {
    num: '02',
    title: 'Frontend & Mobile',
    caption: 'Responsive web & cross-platform apps',
    items: [
      { name: 'React.js', icon: FaReact, color: '#0284C7' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#16130F' },
      { name: 'React Native', icon: FaReact, color: '#0EA5E9' },
      { name: 'Expo', icon: SiExpo, color: '#16130F' },
      { name: 'Capacitor', icon: TbDeviceMobile, color: '#119EFF' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'shadcn/ui', icon: TbComponents, color: '#16130F' },
      { name: 'Framer Motion', icon: SiFramer, color: '#144536' },
      { name: 'Recharts', icon: TbChartBar, color: '#1E6F4E' },
    ],
  },
  {
    num: '03',
    title: 'Backend & Edge',
    caption: 'REST APIs, auth & edge runtimes',
    items: [
      { name: 'Node.js', icon: FaNodeJs, color: '#2F855A' },
      { name: 'Express.js', icon: SiExpress, color: '#16130F' },
      { name: 'Flask / FastAPI', icon: SiFastapi, color: '#009688' },
      { name: 'Cloudflare Workers', icon: SiCloudflare, color: '#F38020' },
      { name: 'Hono', icon: TbFlame, color: '#E36002' },
      { name: 'REST APIs', icon: TbApi, color: '#2537D8' },
      { name: 'Auth & RBAC', icon: TbShieldLock, color: '#144536' },
    ],
  },
  {
    num: '04',
    title: 'AI & Data',
    caption: 'LLMs, RAG retrieval & voice pipelines',
    dark: true,
    items: [
      { name: 'Gemini API', icon: TbSparkles, color: '#E8C24A' },
      { name: 'Whisper', icon: TbMicrophone, color: '#7AE2B5' },
      { name: 'RAG', icon: TbDatabaseSearch, color: '#9BB0FF' },
      { name: 'Qdrant', icon: TbDatabaseSearch, color: '#F28B82' },
      { name: 'Hindsight', icon: TbBrain, color: '#E8C24A' },
      { name: 'DeepSeek', icon: TbBrain, color: '#6CD4E8' },
    ],
  },
  {
    num: '05',
    title: 'Databases & ORM',
    caption: 'Relational, document & edge storage',
    items: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791' },
      { name: 'Prisma', icon: SiPrisma, color: '#16130F' },
      { name: 'MongoDB', icon: SiMongodb, color: '#2F855A' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'Cloudflare D1', icon: SiCloudflare, color: '#F38020' },
    ],
  },
  {
    num: '06',
    title: 'Tools & Deployment',
    caption: 'Shipping, containers & version control',
    items: [
      { name: 'Git', icon: FaGitAlt, color: '#F05032' },
      { name: 'GitHub', icon: FaGithub, color: '#16130F' },
      { name: 'Docker', icon: FaDocker, color: '#2496ED' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'Algorand TestNet', icon: SiAlgorand, color: '#16130F' },
      { name: 'Vercel', icon: SiVercel, color: '#16130F' },
      { name: 'Netlify', icon: SiNetlify, color: '#008A80' },
    ],
  },
];

const TechStackPage = () => {
  return (
    <>
      <Helmet>
        <title>Tech Stack &amp; Analytics | Manan Patel</title>
        <meta
          name="description"
          content="Full technical stack across web, mobile, AI/RAG, databases, and edge runtimes — plus live GitHub and LeetCode stats."
        />
      </Helmet>

      <Topbar tone="light" />

      <div className="hoarding-shell">
        <section className="page-card grid-coconut text-[#16130F] px-6 sm:px-10 md:px-14 lg:px-16 pt-28 sm:pt-32 pb-16 sm:pb-24">
          <div className="max-w-[1260px] mx-auto">
            <div className="pb-10 border-b border-[#16130F]/12 mb-12">
              <p className="font-code text-xs uppercase tracking-[0.2em] text-[#144536] font-semibold mb-3">
                Engineering Arsenal
              </p>
              <h1 className="font-display text-[clamp(3.6rem,8vw,6.8rem)] leading-[0.88] text-[#16130F] mb-4">
                TECH <span className="text-[#144536]">STACK</span>
              </h1>
              <p className="text-base sm:text-lg text-[#5D584E] max-w-2xl">
                Every language, framework, AI pipeline, database, and deployment platform used across my client sites, SaaS products, and mobile apps.
              </p>
            </div>

            <div className="space-y-12">
              {STACK_GROUPS.map((group) => {
                const isDark = Boolean(group.dark);
                return (
                  <div key={group.title}>
                    <div className="flex flex-wrap items-center gap-3.5 mb-5">
                      <span
                        className={`w-9 h-9 rounded-full font-code text-xs font-bold flex items-center justify-center shrink-0 ${
                          isDark
                            ? 'bg-[#E8C24A] text-[#0A1411]'
                            : 'bg-[#16130F] text-[#F0E6D2]'
                        }`}
                      >
                        {group.num}
                      </span>
                      <div>
                        <h2 className="font-display text-3xl sm:text-4xl text-[#16130F] leading-none">
                          {group.title}
                        </h2>
                        <p className="font-code text-[11px] text-[#5D584E] mt-0.5">
                          {group.caption}
                        </p>
                      </div>
                      <div className="h-px flex-1 bg-[#16130F]/12 hidden sm:block" />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                      {group.items.map(({ name, icon: Icon }) => (
                        <div
                          key={name}
                          className={`rounded-[18px] p-5 border flex flex-col items-center justify-center text-center group hover:-translate-y-1 transition-all ${
                            isDark
                              ? 'bg-[#0A1411] text-[#F0E6D2] border-[#144536] hover:border-[#E8C24A]'
                              : 'bg-[#F4F3EF] text-[#16130F] border-[#16130F]/12 hover:border-[#144536]'
                          }`}
                        >
                          <div
                            className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 border group-hover:scale-110 transition-transform ${
                              isDark
                                ? 'bg-[#101E19] border-[#F0E6D2]/12 text-[#E8C24A]'
                                : 'bg-white border-[#16130F]/10 text-[#144536]'
                            }`}
                          >
                            <Icon size={24} />
                          </div>
                          <span className="text-xs sm:text-[13px] font-bold leading-snug">
                            {name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <GithubAnalyticsBand />
        <LeetCodeAnalyticsBand />
        <ContactBand />
        <SiteFooter />
      </div>
    </>
  );
};

export default TechStackPage;
