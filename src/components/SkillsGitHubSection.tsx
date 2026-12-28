import { useEffect, useState, useMemo } from 'react';
import {
  ActivityEntry,
  CERTIFICATES,
  PROFILE,
  ProjectItem,
  SkillGroup,
} from '../data/portfolio';

interface SkillsGitHubSectionProps {
  projects: ProjectItem[];
  skillGroups: SkillGroup[];
  activityLog: ActivityEntry[];
  onAddSkill: (category: string, skillName: string) => void;
}

interface GitHubUser {
  login: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  created_at: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at?: string;
}

const CHART_COLORS = ['#16325b', '#2b5ca3', '#d4a84f', '#5c7fa8', '#6b7280', '#0f766e'];

interface DonutSlice {
  label: string;
  count: number;
  percent: number;
  color: string;
  dashArray: string;
  dashOffset: number;
}

function buildDonutSlices(counts: { label: string; count: number }[]): DonutSlice[] {
  const total = counts.reduce((sum, item) => sum + item.count, 0) || 1;
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return counts.map((item, idx) => {
    const ratio = item.count / total;
    const len = ratio * circumference;
    const slice: DonutSlice = {
      label: item.label,
      count: item.count,
      percent: Math.round(ratio * 100),
      color: CHART_COLORS[idx % CHART_COLORS.length],
      dashArray: `${len} ${circumference - len}`,
      dashOffset: -offset,
    };
    offset += len;
    return slice;
  });
}

export default function SkillsGitHubSection({
  projects,
  skillGroups,
  activityLog,
  onAddSkill,
}: SkillsGitHubSectionProps) {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [status, setStatus] = useState<'loading' | 'live' | 'unavailable'>('loading');
  const [activeSlice, setActiveSlice] = useState<string | null>(null);
  const [addingFor, setAddingFor] = useState<string | null>(null);
  const [newSkill, setNewSkill] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function fetchGitHub() {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}`),
          fetch(
            `https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100&sort=updated`
          ),
        ]);
        if (!uRes.ok || !rRes.ok) throw new Error('GitHub API unavailable');
        const uData: GitHubUser = await uRes.json();
        const rData: GitHubRepo[] = await rRes.json();
        if (!cancelled && Array.isArray(rData)) {
          setUser(uData);
          setRepos(rData);
          setStatus('live');
        }
      } catch {
        if (!cancelled) {
          setStatus('unavailable');
        }
      }
    }

    fetchGitHub();
    return () => {
      cancelled = true;
    };
  }, []);

  const totalStars = useMemo(
    () => repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0),
    [repos]
  );

  // Dynamically derive languages from live GitHub repos + fall back to current project stack if offline
  const languageCounts = useMemo(() => {
    const map = new Map<string, number>();
    if (repos.length > 0) {
      repos.forEach((r) => {
        const lang = r.language || 'Docs / Other';
        map.set(lang, (map.get(lang) || 0) + 1);
      });
    } else {
      projects.forEach((p) => {
        p.stack.forEach((tech) => {
          map.set(tech, (map.get(tech) || 0) + 1);
        });
      });
    }
    return Array.from(map.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [repos, projects]);

  const langSlices = useMemo(() => buildDonutSlices(languageCounts), [languageCounts]);

  // Dynamic Project Breakdown computed directly from live projects state
  const projectBreakdown = useMemo(() => {
    const completedCount = projects.filter((p) => p.status === 'Completed').length;
    const inProgressCount = projects.filter((p) => p.status === 'In Progress').length;
    const counts = [
      { label: 'Completed', count: completedCount },
      { label: 'In Progress', count: inProgressCount },
    ].filter((c) => c.count > 0);
    return buildDonutSlices(counts);
  }, [projects]);

  // Dynamic Activity timeline combining live GitHub repo updates + local portfolio update log
  const dailyActivity = useMemo(() => {
    const dayMap = new Map<string, number>();

    repos.forEach((r) => {
      const dt = new Date(r.updated_at || r.pushed_at || '');
      if (isNaN(dt.getTime())) return;
      const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`;
      dayMap.set(key, (dayMap.get(key) || 0) + 1);
    });

    activityLog.forEach((entry) => {
      const dt = new Date(entry.dateIso);
      if (isNaN(dt.getTime())) return;
      const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`;
      dayMap.set(key, (dayMap.get(key) || 0) + 1);
    });

    return Array.from(dayMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-6)
      .map(([key, count]) => {
        const [y, m] = key.split('-');
        const label = new Date(Number(y), Number(m) - 1, 1).toLocaleDateString('en-US', {
          month: 'short',
          year: '2-digit',
        });
        return { key, label, count };
      });
  }, [repos, activityLog]);

  const maxActivity = Math.max(...dailyActivity.map((d) => d.count), 1);
  const totalSkillsCount = skillGroups.reduce((sum, g) => sum + g.skills.length, 0);

  const handleSkillSubmit = (category: string) => {
    const cleaned = newSkill.trim();
    if (!cleaned) return;
    onAddSkill(category, cleaned);
    setNewSkill('');
    setAddingFor(null);
  };

  return (
    <section id="skills" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            Skills &amp; GitHub Activity
          </h2>
          <p className="mt-2 text-[15.5px] text-ink-secondary max-w-2xl">
            Live stats synced from{' '}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-navy font-medium hover:underline"
            >
              github.com/{PROFILE.githubUsername}
            </a>{' '}
            and your current portfolio projects and skills.
          </p>
        </div>
        <span className="font-mono text-xs text-ink-muted shrink-0">
          {status === 'loading' && 'Loading GitHub data…'}
          {status === 'live' && 'Live from GitHub API'}
          {status === 'unavailable' && 'Derived from portfolio data'}
        </span>
      </div>

      {/* Dynamic KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <div className="rounded-lg border border-rule bg-surface p-5">
          <div className="flex items-center justify-between text-ink-muted text-xs font-mono">
            <span>Public Repos</span>
            <i className="bi bi-journal-code text-navy text-base" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-ink tabular-nums">
            {user ? user.public_repos : '—'}
          </p>
        </div>
        <div className="rounded-lg border border-rule bg-surface p-5">
          <div className="flex items-center justify-between text-ink-muted text-xs font-mono">
            <span>Stars Earned</span>
            <i className="bi bi-star text-navy text-base" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-ink tabular-nums">
            {user ? totalStars : '—'}
          </p>
        </div>
        <div className="rounded-lg border border-rule bg-surface p-5">
          <div className="flex items-center justify-between text-ink-muted text-xs font-mono">
            <span>Portfolio Projects</span>
            <i className="bi bi-folder2-open text-navy text-base" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-ink tabular-nums">
            {projects.length}
          </p>
        </div>
        <div className="rounded-lg border border-rule bg-surface p-5">
          <div className="flex items-center justify-between text-ink-muted text-xs font-mono">
            <span>Listed Skills</span>
            <i className="bi bi-layers text-navy text-base" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-ink tabular-nums">
            {totalSkillsCount}
          </p>
        </div>
      </div>

      {/* Dynamic Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
        {/* Languages Donut Chart */}
        <div className="lg:col-span-5 rounded-lg border border-rule bg-surface p-6">
          <h3 className="font-display text-lg font-bold text-ink">
            {repos.length > 0 ? 'Repository Languages' : 'Project Technologies'}
          </h3>
          <p className="text-xs text-ink-muted mt-0.5">
            {repos.length > 0
              ? `Auto-computed from ${repos.length} GitHub repositories`
              : `Auto-computed from ${projects.length} portfolio projects`}
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-center gap-6">
            <div className="relative w-36 h-36 shrink-0">
              <svg
                viewBox="0 0 140 140"
                className="w-full h-full -rotate-90"
                role="img"
                aria-label="Languages donut chart"
              >
                <circle cx="70" cy="70" r="56" fill="none" stroke="#eef1f5" strokeWidth="18" />
                {langSlices.map((slice) => {
                  const dimmed = activeSlice && activeSlice !== slice.label;
                  return (
                    <circle
                      key={slice.label}
                      cx="70"
                      cy="70"
                      r="56"
                      fill="none"
                      stroke={slice.color}
                      strokeWidth={activeSlice === slice.label ? 21 : 18}
                      strokeDasharray={slice.dashArray}
                      strokeDashoffset={slice.dashOffset}
                      className="transition-all duration-200 cursor-pointer"
                      style={{ opacity: dimmed ? 0.35 : 1 }}
                      onMouseEnter={() => setActiveSlice(slice.label)}
                      onMouseLeave={() => setActiveSlice(null)}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                <span className="font-display text-xl font-bold text-ink tabular-nums">
                  {activeSlice
                    ? langSlices.find((s) => s.label === activeSlice)?.count ?? 0
                    : languageCounts.reduce((a, b) => a + b.count, 0)}
                </span>
                <span className="font-mono text-[10px] text-ink-muted">entries</span>
              </div>
            </div>

            <ul className="w-full space-y-2.5 text-sm">
              {langSlices.map((slice) => (
                <li
                  key={slice.label}
                  onMouseEnter={() => setActiveSlice(slice.label)}
                  onMouseLeave={() => setActiveSlice(null)}
                  className="flex items-center justify-between gap-2 cursor-default"
                >
                  <span className="inline-flex items-center gap-2 text-ink-secondary">
                    <span
                      className="w-3 h-3 rounded-sm shrink-0"
                      style={{ backgroundColor: slice.color }}
                    />
                    <span className={activeSlice === slice.label ? 'text-ink font-semibold' : ''}>
                      {slice.label}
                    </span>
                  </span>
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {slice.count} ({slice.percent}%)
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Dynamic Project Breakdown & Activity */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="rounded-lg border border-rule bg-surface p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-ink">
                Project Breakdown
              </h3>
              <p className="text-xs text-ink-muted mt-0.5">
                Updates live as projects change status
              </p>
            </div>
            <div className="mt-5 flex items-center gap-5">
              <div className="relative w-28 h-28 shrink-0">
                <svg
                  viewBox="0 0 140 140"
                  className="w-full h-full -rotate-90"
                  role="img"
                  aria-label="Project breakdown donut chart"
                >
                  <circle cx="70" cy="70" r="56" fill="none" stroke="#eef1f5" strokeWidth="18" />
                  {projectBreakdown.map((slice) => (
                    <circle
                      key={slice.label}
                      cx="70"
                      cy="70"
                      r="56"
                      fill="none"
                      stroke={slice.color}
                      strokeWidth="18"
                      strokeDasharray={slice.dashArray}
                      strokeDashoffset={slice.dashOffset}
                    />
                  ))}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="font-display text-xl font-bold text-ink tabular-nums">
                    {projects.length}
                  </span>
                  <span className="font-mono text-[10px] text-ink-muted">total</span>
                </div>
              </div>
              <ul className="space-y-2 text-xs">
                {projectBreakdown.map((s) => (
                  <li key={s.label} className="flex items-center gap-2 text-ink-secondary">
                    <span
                      className="w-2.5 h-2.5 rounded-sm shrink-0"
                      style={{ backgroundColor: s.color }}
                    />
                    <span>
                      {s.label}:{' '}
                      <strong className="text-ink tabular-nums">
                        {s.count} ({s.percent}%)
                      </strong>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-lg border border-rule bg-surface p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-ink">
                Activity Timeline
              </h3>
              <p className="text-xs text-ink-muted mt-0.5">
                GitHub repo updates &amp; portfolio changes
              </p>
            </div>
            {dailyActivity.length === 0 ? (
              <p className="text-xs text-ink-muted mt-6">
                No activity recorded yet. Add a project or skill to see updates here.
              </p>
            ) : (
              <div className="mt-5 flex items-end gap-3 h-32 pt-4">
                {dailyActivity.map((m) => {
                  const heightPct = Math.max(20, Math.round((m.count / maxActivity) * 100));
                  return (
                    <div
                      key={m.key}
                      className="flex-1 flex flex-col items-center justify-end h-full"
                    >
                      <span className="font-mono text-xs font-medium text-navy tabular-nums mb-1">
                        {m.count}
                      </span>
                      <div
                        className="w-full max-w-[40px] bg-navy rounded-t-sm transition-all duration-300"
                        style={{ height: `${heightPct}%` }}
                        title={`${m.label}: ${m.count} updates`}
                      />
                      <span className="font-mono text-[10px] text-ink-muted mt-2 whitespace-nowrap">
                        {m.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Live GitHub Repositories List */}
      {repos.length > 0 && (
        <div className="rounded-lg border border-rule bg-surface overflow-hidden mb-10">
          <div className="px-6 py-4 border-b border-rule flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-bold text-ink">
                Public GitHub Repositories
              </h3>
              <p className="text-xs text-ink-muted mt-0.5">
                Synced directly from github.com/{PROFILE.githubUsername}
              </p>
            </div>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-display font-semibold text-navy hover:underline"
            >
              <span>Open GitHub Profile</span>
              <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
            </a>
          </div>
          <div className="divide-y divide-rule">
            {repos.map((repo) => (
              <div
                key={repo.id}
                className="px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-paper/70 transition-colors"
              >
                <div className="min-w-0">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-sm font-medium text-navy hover:underline"
                  >
                    {repo.name}
                  </a>
                  <p className="text-xs text-ink-muted mt-0.5 truncate">
                    {repo.description || 'Public repository on GitHub'}
                  </p>
                </div>
                <div className="flex items-center gap-4 font-mono text-xs text-ink-secondary shrink-0 tabular-nums">
                  <span>{repo.language || 'Docs / Other'}</span>
                  <span className="inline-flex items-center gap-1">
                    <i className="bi bi-star" aria-hidden="true" />
                    {repo.stargazers_count}
                  </span>
                  <span className="text-ink-muted">
                    {new Date(repo.updated_at).toLocaleDateString('en-US', {
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Technical Skills Grid (with live Add Skill support persisted in localStorage) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {skillGroups.map((group) => (
          <div key={group.category} className="rounded-lg border border-rule bg-surface p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 text-navy font-display font-semibold text-sm">
                  <i className={`bi ${group.icon}`} aria-hidden="true" />
                  <span>{group.category}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAddingFor(addingFor === group.category ? null : group.category);
                    setNewSkill('');
                  }}
                  className="text-xs text-ink-muted hover:text-navy cursor-pointer"
                  aria-label={`Add skill to ${group.category}`}
                >
                  <i className={`bi ${addingFor === group.category ? 'bi-x' : 'bi-plus-lg'}`} aria-hidden="true" />
                </button>
              </div>
              <ul className="space-y-1.5 text-sm text-ink-secondary">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>

            {addingFor === group.category && (
              <div className="mt-3 pt-3 border-t border-rule flex gap-2">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSkillSubmit(group.category);
                    }
                  }}
                  placeholder="New skill"
                  className="flex-1 min-w-0 px-2.5 py-1 rounded border border-rule bg-paper text-xs text-ink focus:outline-none focus:border-navy"
                />
                <button
                  type="button"
                  onClick={() => handleSkillSubmit(group.category)}
                  className="px-2.5 py-1 rounded bg-navy text-surface text-xs font-medium cursor-pointer"
                >
                  Add
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Recent Portfolio Activity Log (persisted dynamically) */}
      {activityLog.length > 0 && (
        <div className="mt-10 pt-8 border-t border-rule">
          <h3 className="font-display text-lg font-bold text-ink mb-4">Recent Updates</h3>
          <div className="divide-y divide-rule border-y border-rule bg-surface rounded-lg overflow-hidden">
            {activityLog.slice(0, 5).map((entry) => (
              <div
                key={entry.id}
                className="px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
              >
                <div>
                  <span className="font-medium text-ink">{entry.action}</span>
                  <span className="text-ink-muted mx-2">·</span>
                  <span className="text-ink-secondary">{entry.detail}</span>
                </div>
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {new Date(entry.dateIso).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Coursework & Certifications */}
      <div className="mt-10 pt-8 border-t border-rule">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h3 className="font-display text-xl font-bold text-ink">
            Coursework &amp; Certifications
          </h3>
          <a
            href={PROFILE.linkedinCertsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-display font-semibold text-navy hover:underline"
          >
            <span>Verify on LinkedIn</span>
            <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CERTIFICATES.map((cert) => (
            <div key={cert.title} className="rounded-lg border border-rule bg-surface p-4">
              <p className="font-medium text-sm text-ink leading-snug">{cert.title}</p>
              <p className="font-mono text-[11px] text-ink-muted mt-1.5 tabular-nums">
                {cert.issuer} · {cert.year}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
