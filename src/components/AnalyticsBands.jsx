import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { FaBookBookmark, FaStar, FaUsers } from 'react-icons/fa6';
import { BiCodeAlt } from 'react-icons/bi';
import { FiArrowUpRight } from 'react-icons/fi';
import { PROFILE } from '../data/portfolioData';

function AnimatedNumber({ value, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motionValue = useMotionValue(prefersReduced ? value : 0);
  const rounded = useTransform(motionValue, (latest) =>
    Math.round(latest).toLocaleString()
  );

  useEffect(() => {
    if (typeof value !== 'number') return;
    if (prefersReduced) {
      motionValue.set(value);
      return;
    }
    if (inView) {
      const controls = animate(motionValue, value, {
        duration: 1.4,
        ease: 'easeOut',
      });
      return controls.stop;
    }
  }, [inView, value, motionValue, prefersReduced]);

  return (
    <motion.span ref={ref} className={`inline-block ${className}`}>
      {rounded}
    </motion.span>
  );
}

export const GithubAnalyticsBand = () => {
  const [repos, setRepos] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchGithub = async () => {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.githubHandle}`),
          fetch(
            `https://api.github.com/users/${PROFILE.githubHandle}/repos?sort=updated&per_page=100`
          ),
        ]);
        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API rate-limited');
        }
        const userData = await userRes.json();
        const reposData = await reposRes.json();

        if (!active) return;

        if (Array.isArray(reposData)) {
          const langMap = {};
          let totalStars = 0;

          reposData.forEach((repo) => {
            if (repo.language) {
              langMap[repo.language] = (langMap[repo.language] || 0) + 1;
            }
            if (typeof repo.stargazers_count === 'number') {
              totalStars += repo.stargazers_count;
            }
          });

          const sortedLangs = Object.entries(langMap)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 8)
            .map(([name]) => name);

          setStats({
            repoCount:
              typeof userData.public_repos === 'number'
                ? userData.public_repos
                : reposData.length,
            totalStars,
            followers:
              typeof userData.followers === 'number' ? userData.followers : 0,
            languagesCount: Object.keys(langMap).length,
            topLanguages: sortedLangs,
          });
          setRepos(reposData.filter((r) => !r.fork).slice(0, 6));
        }
      } catch {
        if (active) setStats(null);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchGithub();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="github-stats"
      aria-labelledby="github-heading"
      className="page-card grid-red text-[#F0E6D2] px-6 sm:px-10 md:px-14 lg:px-16 py-16 sm:py-20 border-t border-[#F0E6D2]/14"
    >
      <div className="max-w-[1260px] mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="flex items-center gap-4">
            <img
              src={`https://github.com/${PROFILE.githubHandle}.png`}
              alt="GitHub Avatar"
              loading="lazy"
              className="w-14 h-14 rounded-full object-cover border-2 border-[#E8C24A]"
            />
            <div>
              <p className="font-code text-[11px] uppercase tracking-[0.2em] text-[#E8C24A] mb-1">
                Live GitHub Profile Data
              </p>
              <h2
                id="github-heading"
                className="font-display text-4xl sm:text-5xl leading-none text-[#F0E6D2]"
              >
                @{PROFILE.githubHandle}
              </h2>
            </div>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F0E6D2] text-[#16130F] font-code text-xs font-bold uppercase tracking-wider hover:bg-[#E8C24A] transition-colors w-fit"
          >
            View GitHub <FiArrowUpRight size={15} />
          </a>
        </div>

        {loading ? (
          <div className="paper-surface rounded-[20px] border border-[#16130F]/14 p-10 text-center font-code text-xs text-[#5D584E]">
            <span className="relative z-10">Loading live GitHub metrics…</span>
          </div>
        ) : stats ? (
          <>
            {/* Paper-Stock Stat Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { icon: FaBookBookmark, label: 'Public Repos', value: stats.repoCount },
                { icon: FaStar, label: 'Total Stars', value: stats.totalStars },
                { icon: BiCodeAlt, label: 'Languages', value: stats.languagesCount },
                { icon: FaUsers, label: 'Followers', value: stats.followers },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="paper-surface rounded-[18px] border border-[#16130F]/16 p-5 sm:p-6 shadow-[0_14px_32px_rgba(10,20,17,0.2)]"
                >
                  <div className="relative z-10 flex items-center gap-3 mb-2">
                    <Icon className="text-[#144536]" size={20} />
                    <span className="font-display text-4xl text-[#16130F] leading-none">
                      <AnimatedNumber value={value} />
                    </span>
                  </div>
                  <span className="relative z-10 font-code text-xs text-[#5D584E] uppercase tracking-wider font-semibold">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Top Languages */}
            {stats.topLanguages.length > 0 && (
              <div className="flex flex-wrap items-center gap-2.5 mb-8">
                <span className="font-code text-xs uppercase tracking-wider text-[#F0E6D2]/85 mr-1">
                  Top languages:
                </span>
                {stats.topLanguages.map((lang) => (
                  <span
                    key={lang}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4F3EF] border border-[#16130F]/14 font-code text-xs font-semibold text-[#16130F]"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#144536]" />
                    {lang}
                  </span>
                ))}
              </div>
            )}

            {/* Recently Updated Public Repositories inside Unified Paper Card */}
            {repos.length > 0 && (
              <div className="paper-surface rounded-[22px] border border-[#16130F]/16 p-6 sm:p-7 shadow-[0_18px_42px_rgba(10,20,17,0.24)]">
                <div className="relative z-10 flex items-center justify-between mb-6">
                  <h3 className="font-display text-3xl text-[#16130F]">
                    RECENTLY UPDATED REPOSITORIES
                  </h3>
                  <a
                    href={`${PROFILE.githubUrl}?tab=repositories`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-code text-xs font-bold text-[#144536] hover:underline"
                  >
                    Browse all →
                  </a>
                </div>

                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {repos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-[14px] bg-[#F4F3EF] border border-[#16130F]/12 p-4 flex flex-col hover:border-[#144536] hover:-translate-y-0.5 transition-all group"
                    >
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <h4 className="font-bold text-sm text-[#16130F] group-hover:text-[#144536] transition-colors truncate">
                          {repo.name}
                        </h4>
                        <span className="inline-flex items-center gap-1 font-code text-[11px] font-semibold text-[#5D584E] shrink-0">
                          <FaStar className="text-[#144536]" size={11} />
                          {repo.stargazers_count}
                        </span>
                      </div>
                      <p className="text-xs text-[#5D584E] line-clamp-2 flex-1 mb-3 leading-relaxed">
                        {repo.description || 'Public repository on GitHub.'}
                      </p>
                      <div className="flex items-center justify-between font-code text-[10.5px] text-[#5D584E]">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#144536]" />
                          {repo.language || 'Code'}
                        </span>
                        <FiArrowUpRight
                          size={13}
                          className="text-[#16130F] group-hover:text-[#144536]"
                        />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="paper-surface rounded-[18px] border border-[#16130F]/14 p-8 text-center font-code text-sm text-[#5D584E]">
            <span className="relative z-10">
              Live GitHub data is temporarily unavailable (rate limit or network). Browse my repositories directly at{' '}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#144536] font-bold underline"
              >
                github.com/{PROFILE.githubHandle}
              </a>
              .
            </span>
          </div>
        )}
      </div>
    </section>
  );
};

export const LeetCodeAnalyticsBand = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(`https://leetcode-api-faisalshohag.vercel.app/${PROFILE.leetcodeHandle}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.totalSolved === 'number') {
          setStats(data);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="leetcode-stats"
      aria-labelledby="leetcode-heading"
      className="page-card grid-red text-[#F0E6D2] px-6 sm:px-10 md:px-14 lg:px-16 py-16 sm:py-20 border-t border-[#F0E6D2]/14"
    >
      <div className="max-w-[1260px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-code text-xs uppercase tracking-[0.2em] text-[#E8C24A] font-semibold mb-2">
              Live Problem Solving Stats
            </p>
            <h2
              id="leetcode-heading"
              className="font-display text-5xl sm:text-6xl leading-[0.9] text-[#F0E6D2]"
            >
              LEETCODE <span className="text-[#E8C24A]">JOURNEY</span>
            </h2>
          </div>

          <a
            href={PROFILE.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F0E6D2] text-[#16130F] font-code text-xs font-bold uppercase tracking-wider hover:bg-[#E8C24A] transition-colors w-fit"
          >
            @{PROFILE.leetcodeHandle} <FiArrowUpRight size={15} />
          </a>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-36">
            <div
              className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#E8C24A]"
              aria-label="Loading LeetCode stats"
            />
          </div>
        ) : stats ? (
          <div className="space-y-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="paper-surface rounded-[20px] p-6 border border-[#16130F]/16 text-center shadow-[0_14px_32px_rgba(10,20,17,0.2)]">
                <p className="relative z-10 font-code text-[11px] uppercase tracking-widest text-[#5D584E] font-bold mb-2">
                  Total Solved
                </p>
                <AnimatedNumber
                  value={stats.totalSolved}
                  className="relative z-10 font-display text-5xl sm:text-6xl text-[#16130F] leading-none"
                />
                <p className="relative z-10 font-code text-xs text-[#5D584E] mt-2">
                  out of {stats.totalQuestions}
                </p>
              </div>

              <div className="paper-surface rounded-[20px] p-6 border border-[#16130F]/16 text-center shadow-[0_14px_32px_rgba(10,20,17,0.2)]">
                <p className="relative z-10 font-code text-[11px] uppercase tracking-widest text-[#144536] font-bold mb-2">
                  Easy
                </p>
                <AnimatedNumber
                  value={stats.easySolved}
                  className="relative z-10 font-display text-5xl sm:text-6xl text-[#144536] leading-none"
                />
                <p className="relative z-10 font-code text-xs text-[#5D584E] mt-2">
                  out of {stats.totalEasy}
                </p>
              </div>

              <div className="paper-surface rounded-[20px] p-6 border border-[#16130F]/16 text-center shadow-[0_14px_32px_rgba(10,20,17,0.2)]">
                <p className="relative z-10 font-code text-[11px] uppercase tracking-widest text-[#8A690E] font-bold mb-2">
                  Medium
                </p>
                <AnimatedNumber
                  value={stats.mediumSolved}
                  className="relative z-10 font-display text-5xl sm:text-6xl text-[#8A690E] leading-none"
                />
                <p className="relative z-10 font-code text-xs text-[#5D584E] mt-2">
                  out of {stats.totalMedium}
                </p>
              </div>

              <div className="paper-surface rounded-[20px] p-6 border border-[#16130F]/16 text-center shadow-[0_14px_32px_rgba(10,20,17,0.2)]">
                <p className="relative z-10 font-code text-[11px] uppercase tracking-widest text-[#16130F] font-bold mb-2">
                  Hard
                </p>
                <AnimatedNumber
                  value={stats.hardSolved}
                  className="relative z-10 font-display text-5xl sm:text-6xl text-[#16130F] leading-none"
                />
                <p className="relative z-10 font-code text-xs text-[#5D584E] mt-2">
                  out of {stats.totalHard}
                </p>
              </div>
            </div>

            {typeof stats.ranking === 'number' && stats.ranking > 0 && (
              <div className="paper-surface rounded-[22px] text-[#16130F] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#16130F]/16 shadow-[0_18px_42px_rgba(10,20,17,0.22)]">
                <div className="relative z-10">
                  <h3 className="font-display text-3xl sm:text-4xl text-[#16130F]">
                    GLOBAL RANKING
                  </h3>
                  <p className="text-sm text-[#5D584E] mt-1">
                    Live ranking returned from LeetCode for @{PROFILE.leetcodeHandle}.
                  </p>
                </div>
                <div className="relative z-10 flex items-baseline gap-1.5">
                  <span className="font-display text-3xl text-[#144536]">#</span>
                  <AnimatedNumber
                    value={stats.ranking}
                    className="font-display text-5xl sm:text-6xl text-[#144536] leading-none"
                  />
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="paper-surface rounded-[18px] p-8 text-center font-code text-sm text-[#5D584E] border border-[#16130F]/14">
            <span className="relative z-10">
              Live LeetCode data is temporarily unavailable. Check my profile directly at{' '}
              <a
                href={PROFILE.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#144536] font-bold underline"
              >
                leetcode.com/u/{PROFILE.leetcodeHandle}
              </a>
              .
            </span>
          </div>
        )}
      </div>
    </section>
  );
};
