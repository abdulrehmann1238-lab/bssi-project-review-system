import React, { createContext, useContext, useMemo, useState } from 'react';
import {
  INITIAL_PROJECTS,
  generateImageCaption,
  generateSlug,
} from '../data/projects';
import type { NewProjectInput, ProjectRecord } from '../types/project';

// Approximate coordinates for common Nevada cities when publishing a demo project
const NEVADA_CITY_COORDS: Record<string, { lat: number; lng: number }> = {
  henderson: { lat: 35.995, lng: -115.055 },
  'las vegas': { lat: 36.1147, lng: -115.1728 },
  summerlin: { lat: 36.1716, lng: -115.329 },
  'north las vegas': { lat: 36.2288, lng: -115.125 },
  enterprise: { lat: 36.015, lng: -115.225 },
  'boulder city': { lat: 35.9786, lng: -114.8325 },
  reno: { lat: 39.5296, lng: -119.8138 },
  sparks: { lat: 39.5349, lng: -119.7527 },
  paradise: { lat: 36.0972, lng: -115.1467 },
  'spring valley': { lat: 36.108, lng: -115.245 },
};

interface ProjectContextValue {
  projects: ProjectRecord[];
  addProject: (input: NewProjectInput) => ProjectRecord;
  resetProjects: () => void;
  isDemoModified: boolean;
  stats: {
    completedProjects: number;
    locationsServed: number;
    clientExperiences: number;
  };
}

const ProjectContext = createContext<ProjectContextValue | undefined>(undefined);

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<ProjectRecord[]>(INITIAL_PROJECTS);

  const addProject = (input: NewProjectInput): ProjectRecord => {
    const cityKey = input.project_city.trim().toLowerCase();
    const baseCoords = NEVADA_CITY_COORDS[cityKey] ?? { lat: 36.08, lng: -115.15 };
    // Slight deterministic offset so multiple projects in the same city don't overlap
    const offset = (projects.length % 7) * 0.012 - 0.03;

    const newRecord: ProjectRecord = {
      id: `project-${String(projects.length + 1).padStart(3, '0')}`,
      slug: `${generateSlug(input.title, input.project_city)}-${Date.now().toString().slice(-4)}`,
      title: input.title.trim(),
      project_city: input.project_city.trim(),
      project_state: input.project_state.trim().toUpperCase() || 'NV',
      project_zip: input.project_zip.trim(),
      project_address:
        input.project_address.trim() ||
        `${input.project_city.trim()}, ${input.project_state.trim().toUpperCase()} ${input.project_zip.trim()}`,
      latitude: Number((baseCoords.lat + offset).toFixed(4)),
      longitude: Number((baseCoords.lng - offset).toFixed(4)),
      project_category: input.project_category,
      featured_image: input.featured_image,
      secondary_image: input.featured_image,
      image_caption: generateImageCaption(
        input.project_city.trim(),
        input.project_state.trim().toUpperCase() || 'NV',
        input.project_zip.trim()
      ),
      review_excerpt:
        input.client_review.trim().length > 130
          ? `${input.client_review.trim().slice(0, 127)}...`
          : input.client_review.trim(),
      project_summary: input.project_summary.trim(),
      about_bssi: `BSSI delivered this ${input.project_category.toLowerCase()} project in ${input.project_city.trim()}, ${input.project_state.trim().toUpperCase()} ${input.project_zip.trim()} with dedicated project management, transparent scheduling, and architectural attention to detail.`,
      client_review: input.client_review.trim(),
      client_name: `${input.client_name.trim()} (Demo Submission)`,
      completion_date: new Date().toISOString().split('T')[0],
      rating: 5,
      is_demo_published: true,
    };

    setProjects((prev) => [newRecord, ...prev]);
    return newRecord;
  };

  const resetProjects = () => {
    setProjects(INITIAL_PROJECTS);
  };

  const isDemoModified = projects.length !== INITIAL_PROJECTS.length;

  const stats = useMemo(() => {
    const uniqueCities = new Set(projects.map((p) => `${p.project_city}-${p.project_state}`));
    return {
      completedProjects: projects.length,
      locationsServed: uniqueCities.size,
      clientExperiences: projects.length,
    };
  }, [projects]);

  return (
    <ProjectContext.Provider
      value={{ projects, addProject, resetProjects, isDemoModified, stats }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export function useProjects(): ProjectContextValue {
  const ctx = useContext(ProjectContext);
  if (!ctx) {
    throw new Error('useProjects must be used within a ProjectProvider');
  }
  return ctx;
}
