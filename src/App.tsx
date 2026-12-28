import { useState, useEffect } from 'react';
import {
  ActivityEntry,
  INITIAL_PROJECTS,
  INITIAL_SKILL_GROUPS,
  ProjectItem,
  SkillGroup,
} from './data/portfolio';
import Header from './components/Header';
import AboutSection from './components/AboutSection';
import ProjectShowcase from './components/ProjectShowcase';
import SkillsGitHubSection from './components/SkillsGitHubSection';
import ResumeSection from './components/ResumeSection';
import HireMeSection from './components/HireMeSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const PROJECTS_KEY = 'kanthan_portfolio_projects_v2';
const SKILLS_KEY = 'kanthan_portfolio_skills_v2';
const ACTIVITY_KEY = 'kanthan_portfolio_activity_v2';

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const [projects, setProjects] = useState<ProjectItem[]>(() =>
    loadStored<ProjectItem[]>(PROJECTS_KEY, INITIAL_PROJECTS)
  );
  const [skillGroups, setSkillGroups] = useState<SkillGroup[]>(() =>
    loadStored<SkillGroup[]>(SKILLS_KEY, INITIAL_SKILL_GROUPS)
  );
  const [activityLog, setActivityLog] = useState<ActivityEntry[]>(() => {
    try {
      const raw = localStorage.getItem(ACTIVITY_KEY);
      return raw ? (JSON.parse(raw) as ActivityEntry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
    } catch {
      // Ignore storage quota issues
    }
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem(SKILLS_KEY, JSON.stringify(skillGroups));
    } catch {
      // Ignore storage quota issues
    }
  }, [skillGroups]);

  useEffect(() => {
    try {
      localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activityLog));
    } catch {
      // Ignore storage quota issues
    }
  }, [activityLog]);

  const recordActivity = (action: string, detail: string) => {
    const entry: ActivityEntry = {
      id: `act-${Date.now()}`,
      action,
      detail,
      dateIso: new Date().toISOString(),
    };
    setActivityLog((prev) => [entry, ...prev].slice(0, 20));
  };

  const handleAddProject = (project: ProjectItem) => {
    setProjects((prev) => [project, ...prev]);
    recordActivity('Project added', project.title);
  };

  const handleToggleStatus = (id: string) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const nextStatus: ProjectItem['status'] =
          p.status === 'Completed' ? 'In Progress' : 'Completed';
        recordActivity('Status updated', `${p.title} → ${nextStatus}`);
        return { ...p, status: nextStatus };
      })
    );
  };

  const handleRemoveProject = (id: string) => {
    const found = projects.find((p) => p.id === id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
    if (found) {
      recordActivity('Project removed', found.title);
    }
  };

  const handleAddSkill = (category: string, skillName: string) => {
    setSkillGroups((prev) =>
      prev.map((group) => {
        if (group.category !== category) return group;
        if (group.skills.some((s) => s.toLowerCase() === skillName.toLowerCase())) {
          return group;
        }
        recordActivity('Skill added', `${skillName} (${category})`);
        return { ...group, skills: [...group.skills, skillName] };
      })
    );
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-navy focus:text-surface focus:px-4 focus:py-2 focus:rounded-md focus:font-mono focus:text-xs"
      >
        Skip to content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <AboutSection />
        <ProjectShowcase
          projects={projects}
          onAddProject={handleAddProject}
          onToggleStatus={handleToggleStatus}
          onRemoveProject={handleRemoveProject}
        />
        <SkillsGitHubSection
          projects={projects}
          skillGroups={skillGroups}
          activityLog={activityLog}
          onAddSkill={handleAddSkill}
        />
        <ResumeSection />
        <HireMeSection onSelectService={handleSelectService} />
        <ContactSection selectedService={selectedService} />
      </main>

      <Footer />
    </div>
  );
}
