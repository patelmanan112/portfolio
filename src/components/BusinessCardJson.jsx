import { PROFILE } from '../data/portfolioData';

const BusinessCardJson = ({ tilted = true }) => {
  const lines = [
    { num: 1, content: <span className="text-[#5D584E]">{'{'}</span> },
    {
      num: 2,
      content: (
        <>
          {'  '}
          <span className="text-[#0E3227]">&quot;name&quot;</span>
          <span className="text-[#5D584E]">: </span>
          <span className="text-[#1E6F4E]">
            &quot;{PROFILE.firstName} {PROFILE.lastName}&quot;
          </span>
          <span className="text-[#5D584E]">,</span>
        </>
      ),
    },
    {
      num: 3,
      content: (
        <>
          {'  '}
          <span className="text-[#0E3227]">&quot;focus&quot;</span>
          <span className="text-[#5D584E]">: </span>
          <span className="text-[#1E6F4E]">
            &quot;Web, Mobile Apps &amp; AI Integrations&quot;
          </span>
          <span className="text-[#5D584E]">,</span>
        </>
      ),
    },
    {
      num: 4,
      content: (
        <>
          {'  '}
          <span className="text-[#0E3227]">&quot;location&quot;</span>
          <span className="text-[#5D584E]">: </span>
          <span className="text-[#1E6F4E]">&quot;{PROFILE.location}&quot;</span>
          <span className="text-[#5D584E]">,</span>
        </>
      ),
    },
    {
      num: 5,
      content: (
        <>
          {'  '}
          <span className="text-[#0E3227]">&quot;website&quot;</span>
          <span className="text-[#5D584E]">: </span>
          <a
            href={PROFILE.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#144536] underline decoration-[#144536]/40 underline-offset-4 hover:decoration-[#144536]"
          >
            &quot;mananpatel.cv&quot;
          </a>
          <span className="text-[#5D584E]">,</span>
        </>
      ),
    },
    {
      num: 6,
      content: (
        <>
          {'  '}
          <span className="text-[#0E3227]">&quot;email&quot;</span>
          <span className="text-[#5D584E]">: </span>
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-[#144536] underline decoration-[#144536]/40 underline-offset-4 hover:decoration-[#144536]"
          >
            &quot;{PROFILE.email}&quot;
          </a>
          <span className="text-[#5D584E]">,</span>
        </>
      ),
    },
    {
      num: 7,
      content: (
        <>
          {'  '}
          <span className="text-[#0E3227]">&quot;github&quot;</span>
          <span className="text-[#5D584E]">: </span>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#144536] underline decoration-[#144536]/40 underline-offset-4 hover:decoration-[#144536]"
          >
            &quot;github.com/{PROFILE.githubHandle}&quot;
          </a>
          <span className="text-[#5D584E]">,</span>
        </>
      ),
    },
    {
      num: 8,
      content: (
        <>
          {'  '}
          <span className="text-[#0E3227]">&quot;linkedin&quot;</span>
          <span className="text-[#5D584E]">: </span>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#144536] underline decoration-[#144536]/40 underline-offset-4 hover:decoration-[#144536]"
          >
            &quot;/in/manan-patel-557535390&quot;
          </a>
        </>
      ),
    },
    {
      num: 9,
      content: (
        <>
          <span className="text-[#5D584E]">{'}'}</span>
          <span className="blink-cursor inline-block w-[7px] h-[16px] bg-[#144536] ml-1.5 align-middle" />
        </>
      ),
    },
  ];

  return (
    <div
      className={`paper-surface rounded-[20px] border border-[#16130F]/18 shadow-[0_26px_60px_rgba(14,12,10,0.34)] overflow-hidden transition-transform duration-500 ${
        tilted ? 'md:rotate-[2.4deg] hover:rotate-0' : ''
      }`}
    >
      {/* macOS Window Chrome */}
      <div className="relative z-10 flex items-center justify-between px-4 sm:px-5 py-3 bg-[#E9E6DD]/90 border-b border-[#16130F]/10">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#E05A47]" />
          <span className="w-3 h-3 rounded-full bg-[#E8C24A]" />
          <span className="w-3 h-3 rounded-full bg-[#5BB077]" />
        </div>
        <span className="font-code text-xs font-medium text-[#5D584E]">
          Business Card.json
        </span>
        <span className="w-10" />
      </div>

      {/* Code Lines */}
      <div className="relative z-10 p-5 sm:p-7 font-code text-[12px] sm:text-[13.5px] leading-[1.9] overflow-x-auto bg-[#F4F3EF]/85">
        {lines.map((line) => (
          <div key={line.num} className="flex gap-4 sm:gap-5 whitespace-nowrap">
            <span className="w-4 text-right text-[#5D584E]/60 select-none shrink-0">
              {line.num}
            </span>
            <span className="text-[#16130F]">{line.content}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BusinessCardJson;
