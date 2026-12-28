import { useState, useEffect, FormEvent } from 'react';
import { ProjectItem } from '../data/portfolio';

interface ProjectShowcaseProps {
  projects: ProjectItem[];
  onAddProject: (project: ProjectItem) => void;
  onToggleStatus: (id: string) => void;
  onRemoveProject: (id: string) => void;
}

export default function ProjectShowcase({
  projects,
  onAddProject,
  onToggleStatus,
  onRemoveProject,
}: ProjectShowcaseProps) {
  const [filter, setFilter] = useState<'All' | ProjectItem['status']>('All');
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  // Add project form fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Web Application');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [status, setStatus] = useState<ProjectItem['status']>('Completed');
  const [stackText, setStackText] = useState('');
  const [description, setDescription] = useState('');
  const [githubUrl, setGithubUrl] = useState('https://github.com/ekanthan23-cmyk');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const visible = projects.filter((p) => (filter === 'All' ? true : p.status === filter));

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setFormError('Please enter a project title and short description.');
      return;
    }
    const safeUrl =
      githubUrl.trim().startsWith('https://') || githubUrl.trim().startsWith('http://')
        ? githubUrl.trim()
        : 'https://github.com/ekanthan23-cmyk';

    const newProject: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: title.trim(),
      tagline: description.trim().slice(0, 90),
      year: year.trim() || String(new Date().getFullYear()),
      status,
      category: category.trim() || 'Web Application',
      stack: stackText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      description: description.trim(),
      highlights: [
        'Added directly to portfolio project catalog',
        'Automatically reflected in Project Breakdown and Activity stats',
      ],
      githubUrl: safeUrl,
    };

    onAddProject(newProject);
    setTitle('');
    setStackText('');
    setDescription('');
    setFormError('');
    setShowAddForm(false);
  };

  return (
    <section id="projects" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            Projects
          </h2>
          <p className="mt-2 text-[15.5px] text-ink-secondary max-w-2xl">
            Web applications and software projects I have developed. Adding or updating a project here automatically updates the Project Breakdown and Activity dashboard.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start shrink-0">
          <div className="flex items-center gap-1 p-1 rounded-md bg-subtle border border-rule">
            {(['All', 'Completed', 'In Progress'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3 py-1.5 rounded text-xs font-display font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  filter === tab
                    ? 'bg-navy text-surface'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-rule-strong bg-surface text-xs font-display font-semibold text-ink hover:border-navy hover:text-navy transition-colors cursor-pointer"
          >
            <i className={`bi ${showAddForm ? 'bi-x-lg' : 'bi-plus-lg'}`} aria-hidden="true" />
            <span>{showAddForm ? 'Cancel' : 'Add Project'}</span>
          </button>
        </div>
      </div>

      {/* Collapsible Dynamic Add Project Form */}
      {showAddForm && (
        <form
          onSubmit={handleCreate}
          className="mb-8 rounded-lg border border-rule-strong bg-surface p-6 space-y-4"
        >
          <p className="font-display font-bold text-base text-ink">Add New Project</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="proj-title" className="block text-xs font-mono text-ink-secondary mb-1">
                Project Title
              </label>
              <input
                id="proj-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Personal Task Tracker"
                className="w-full px-3 py-2 rounded-md border border-rule bg-paper text-sm text-ink focus:outline-none focus:border-navy"
              />
            </div>
            <div>
              <label htmlFor="proj-category" className="block text-xs font-mono text-ink-secondary mb-1">
                Category
              </label>
              <input
                id="proj-category"
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-rule bg-paper text-sm text-ink focus:outline-none focus:border-navy"
              />
            </div>
            <div>
              <label htmlFor="proj-status" className="block text-xs font-mono text-ink-secondary mb-1">
                Status
              </label>
              <select
                id="proj-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as ProjectItem['status'])}
                className="w-full px-3 py-2 rounded-md border border-rule bg-paper text-sm text-ink focus:outline-none focus:border-navy"
              >
                <option value="Completed">Completed</option>
                <option value="In Progress">In Progress</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="proj-year" className="block text-xs font-mono text-ink-secondary mb-1">
                Year
              </label>
              <input
                id="proj-year"
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-rule bg-paper text-sm text-ink focus:outline-none focus:border-navy"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="proj-stack" className="block text-xs font-mono text-ink-secondary mb-1">
                Technologies (comma separated)
              </label>
              <input
                id="proj-stack"
                type="text"
                value={stackText}
                onChange={(e) => setStackText(e.target.value)}
                placeholder="React, JavaScript, CSS"
                className="w-full px-3 py-2 rounded-md border border-rule bg-paper text-sm text-ink focus:outline-none focus:border-navy"
              />
            </div>
          </div>

          <div>
            <label htmlFor="proj-desc" className="block text-xs font-mono text-ink-secondary mb-1">
              Description
            </label>
            <textarea
              id="proj-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Briefly describe what the project does"
              className="w-full px-3 py-2 rounded-md border border-rule bg-paper text-sm text-ink focus:outline-none focus:border-navy"
            />
          </div>

          <div>
            <label htmlFor="proj-url" className="block text-xs font-mono text-ink-secondary mb-1">
              GitHub Repository Link
            </label>
            <input
              id="proj-url"
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-md border border-rule bg-paper text-sm text-ink focus:outline-none focus:border-navy"
            />
          </div>

          {formError && <p className="text-xs font-mono text-red-700">{formError}</p>}

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-navy text-surface font-display font-semibold text-sm hover:bg-navy-dark transition-colors cursor-pointer"
          >
            <i className="bi bi-check2" aria-hidden="true" />
            <span>Save Project</span>
          </button>
        </form>
      )}

      {/* Uniform Grid — TrafficMind 2.0 appears with identical card design alongside all other projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((project) => (
          <article
            key={project.id}
            className="rounded-lg border border-rule bg-surface p-6 flex flex-col justify-between hover:border-rule-strong transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-ink-muted tabular-nums">
                <span className="truncate">{project.category}</span>
                <span>{project.year}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-ink mt-2">
                {project.title}
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed mt-2">
                {project.description}
              </p>
              <p className="font-mono text-[11px] text-ink-muted mt-4">
                {project.stack.length > 0 ? project.stack.join(' · ') : 'Web Project'}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-rule flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="inline-flex items-center gap-1 text-xs font-display font-semibold text-navy hover:underline cursor-pointer"
                >
                  <span>Details</span>
                  <i className="bi bi-arrow-right" aria-hidden="true" />
                </button>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono text-ink-secondary hover:text-navy transition-colors"
                >
                  <i className="bi bi-github" aria-hidden="true" />
                  <span>Code</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => onToggleStatus(project.id)}
                className="font-mono text-[11px] text-ink-secondary hover:text-navy transition-colors cursor-pointer"
                title="Click to toggle Completed / In Progress"
              >
                {project.status}
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Project Details Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-surface rounded-lg border border-rule-strong max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-rule">
              <div>
                <p className="font-mono text-xs text-ink-muted tabular-nums">
                  {selected.category} · {selected.year} · {selected.status}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold text-ink mt-1"
                >
                  {selected.title}
                </h3>
                <p className="text-sm text-navy font-medium mt-0.5">{selected.tagline}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="w-9 h-9 rounded-md border border-rule text-ink hover:border-navy hover:text-navy flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Close project details"
              >
                <i className="bi bi-x-lg" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm text-ink-secondary leading-relaxed">
              <p>{selected.description}</p>

              <div>
                <h4 className="font-display font-semibold text-ink mb-2">Key Features</h4>
                <ul className="space-y-2">
                  {selected.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <i className="bi bi-check2 text-navy mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display font-semibold text-ink mb-1.5">Technologies Used</h4>
                <p className="font-mono text-xs text-navy">
                  {selected.stack.join(' · ') || 'Not specified'}
                </p>
              </div>
            </div>

            <div className="mt-7 pt-4 border-t border-rule flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-navy text-surface font-display font-semibold text-sm hover:bg-navy-dark transition-colors"
                >
                  <i className="bi bi-github" aria-hidden="true" />
                  <span>View on GitHub</span>
                </a>
                {selected.id.startsWith('proj-') && (
                  <button
                    type="button"
                    onClick={() => {
                      onRemoveProject(selected.id);
                      setSelected(null);
                    }}
                    className="px-3 py-2 rounded-md border border-red-200 text-red-700 font-mono text-xs hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    Remove
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-4 py-2 rounded-md border border-rule-strong text-ink font-display font-semibold text-sm hover:bg-subtle transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
