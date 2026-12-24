import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Info,
  Loader2,
} from 'lucide-react';
import { useProjects } from '../context/ProjectContext';
import { DEMO_IMAGE_OPTIONS } from '../data/projects';
import { SectionHeading } from '../components/SectionHeading';
import type { ProjectCategory, ProjectRecord } from '../types/project';

const ACTIVITY_STEPS = [
  'Project details saved',
  'Location data processed',
  'Review card generated',
  'Map marker added',
  'Project page published',
];

export const PublishingDemo: React.FC = () => {
  const { addProject, resetProjects, isDemoModified, projects } = useProjects();

  const [form, setForm] = useState({
    title: 'Custom Patio & Facade Remodel',
    project_city: 'Henderson',
    project_state: 'NV',
    project_zip: '89012',
    project_address: 'Green Valley, Henderson, NV 89012',
    project_category: 'Exterior' as ProjectCategory,
    project_summary:
      'A complete architectural patio and exterior facade remodel in Henderson, NV 89012 featuring natural stone cladding, custom shade structures, and energy-efficient glazing.',
    client_review:
      'BSSI delivered an extraordinary transformation on schedule. Every detail from permitting to final walkthrough was handled with professionalism.',
    client_name: 'Jordan & Taylor Reed',
    featured_image: DEMO_IMAGE_OPTIONS[0].url,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isPublishing, setIsPublishing] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number>(0);
  const [publishedProject, setPublishedProject] = useState<ProjectRecord | null>(null);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.title.trim()) next.title = 'Project title is required.';
    if (!form.project_city.trim()) next.project_city = 'City is required.';
    if (!form.project_state.trim()) next.project_state = 'State is required.';
    if (!form.project_zip.trim()) next.project_zip = 'ZIP code is required.';
    if (!form.project_summary.trim()) next.project_summary = 'Summary is required.';
    if (!form.client_review.trim()) next.client_review = 'Client review is required.';
    if (!form.client_name.trim()) next.client_name = 'Client name is required.';
    return next;
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsPublishing(true);
    setPublishedProject(null);
    setCompletedSteps(0);

    // Animate the 5 publishing steps sequentially
    ACTIVITY_STEPS.forEach((_, idx) => {
      setTimeout(() => {
        setCompletedSteps(idx + 1);
        if (idx === ACTIVITY_STEPS.length - 1) {
          const created = addProject(form);
          setPublishedProject(created);
          setIsPublishing(false);
        }
      }, (idx + 1) * 260);
    });
  };

  const handleReset = () => {
    resetProjects();
    setPublishedProject(null);
    setCompletedSteps(0);
  };

  return (
    <main className="pt-28 pb-24 bg-[#F6F4EF] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Frontend Publishing Simulation"
            title="See How New Projects Go Live"
            subtitle="Experience how publishing a new project review updates the website automatically."
          />

          {isDemoModified && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] bg-white border border-[#E9E6DE] text-[#343A37] rounded-[4px] hover:border-[#26352F] transition-colors shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Demo Data ({projects.length} Projects)
            </button>
          )}
        </div>

        {/* Technical Context Banner */}
        <div className="mb-10 bg-[#E9EEE8] border border-[#E9E6DE] rounded-[6px] p-4 sm:p-5 flex items-start gap-3">
          <Info className="w-4 h-4 text-[#26352F] mt-0.5 shrink-0" />
          <p className="text-xs sm:text-sm text-[#343A37] leading-relaxed">
            <strong>Frontend Simulation:</strong> This interface demonstrates how
            publishing a single project record updates the homepage, map, carousel, and
            archive in real time.{' '}
            <span className="text-[#777B75]">
              Production integration: ACF location fields → WP Go Maps Pro → automatically
              generated project markers.
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Form */}
          <div className="lg:col-span-7 bg-white border border-[#E9E6DE] rounded-[6px] p-6 sm:p-8">
            <form onSubmit={handlePublish} noValidate className="space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#343A37] mb-1.5">
                  Project Title *
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F6F4EF]/50 border border-[#E9E6DE] rounded-[4px] focus:outline-none focus:border-[#26352F]"
                />
                {errors.title && (
                  <p className="mt-1 text-xs text-red-700">{errors.title}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#343A37] mb-1.5">
                    City *
                  </label>
                  <input
                    type="text"
                    value={form.project_city}
                    onChange={(e) => setForm({ ...form, project_city: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F6F4EF]/50 border border-[#E9E6DE] rounded-[4px] focus:outline-none focus:border-[#26352F]"
                  />
                  {errors.project_city && (
                    <p className="mt-1 text-xs text-red-700">{errors.project_city}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#343A37] mb-1.5">
                    State *
                  </label>
                  <input
                    type="text"
                    value={form.project_state}
                    onChange={(e) => setForm({ ...form, project_state: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F6F4EF]/50 border border-[#E9E6DE] rounded-[4px] focus:outline-none focus:border-[#26352F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#343A37] mb-1.5">
                    ZIP Code *
                  </label>
                  <input
                    type="text"
                    value={form.project_zip}
                    onChange={(e) => setForm({ ...form, project_zip: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F6F4EF]/50 border border-[#E9E6DE] rounded-[4px] focus:outline-none focus:border-[#26352F]"
                  />
                  {errors.project_zip && (
                    <p className="mt-1 text-xs text-red-700">{errors.project_zip}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#343A37] mb-1.5">
                    Project Address / Neighborhood
                  </label>
                  <input
                    type="text"
                    value={form.project_address}
                    onChange={(e) =>
                      setForm({ ...form, project_address: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F6F4EF]/50 border border-[#E9E6DE] rounded-[4px] focus:outline-none focus:border-[#26352F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#343A37] mb-1.5">
                    Project Category
                  </label>
                  <select
                    value={form.project_category}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        project_category: e.target.value as ProjectCategory,
                      })
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F6F4EF]/50 border border-[#E9E6DE] rounded-[4px] focus:outline-none focus:border-[#26352F]"
                  >
                    <option value="Exterior">Exterior</option>
                    <option value="Residential">Residential</option>
                    <option value="Remodeling">Remodeling</option>
                    <option value="Property Improvement">Property Improvement</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#343A37] mb-1.5">
                  Featured Image Selection
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {DEMO_IMAGE_OPTIONS.map((opt) => (
                    <button
                      key={opt.url}
                      type="button"
                      onClick={() => setForm({ ...form, featured_image: opt.url })}
                      className={`group relative rounded-[4px] overflow-hidden border-2 transition-all cursor-pointer ${
                        form.featured_image === opt.url
                          ? 'border-[#26352F]'
                          : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={opt.url}
                        alt={opt.label}
                        className="w-full h-16 object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#343A37] mb-1.5">
                  Project Summary *
                </label>
                <textarea
                  rows={3}
                  value={form.project_summary}
                  onChange={(e) =>
                    setForm({ ...form, project_summary: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F6F4EF]/50 border border-[#E9E6DE] rounded-[4px] focus:outline-none focus:border-[#26352F] resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#343A37] mb-1.5">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    value={form.client_name}
                    onChange={(e) => setForm({ ...form, client_name: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F6F4EF]/50 border border-[#E9E6DE] rounded-[4px] focus:outline-none focus:border-[#26352F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#343A37] mb-1.5">
                    Client Review *
                  </label>
                  <input
                    type="text"
                    value={form.client_review}
                    onChange={(e) => setForm({ ...form, client_review: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F6F4EF]/50 border border-[#E9E6DE] rounded-[4px] focus:outline-none focus:border-[#26352F]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isPublishing}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#26352F] text-[#F6F4EF] rounded-[4px] hover:bg-[#1D2924] transition-colors disabled:opacity-70 cursor-pointer"
              >
                {isPublishing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Publishing Demo Project...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#B68D66]" />
                    <span>Publish Demo Project</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right: Activity Sequence & Result */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E9E6DE] rounded-[6px] p-6 sm:p-8">
              <h3 className="font-sans-ui text-xs font-semibold uppercase tracking-[0.16em] text-[#B68D66] mb-5">
                Automated Publishing Sequence
              </h3>

              <ul className="space-y-4">
                {ACTIVITY_STEPS.map((step, idx) => {
                  const done = completedSteps > idx;
                  return (
                    <li key={step} className="flex items-center gap-3 text-sm">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 transition-colors ${
                          done ? 'text-[#26352F]' : 'text-[#E9E6DE]'
                        }`}
                      />
                      <span className={done ? 'text-[#343A37] font-medium' : 'text-[#777B75]'}>
                        {step}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {publishedProject && (
                <div className="mt-8 pt-6 border-t border-[#E9E6DE]">
                  <div className="p-4 rounded-[4px] bg-[#E9EEE8] text-[#26352F] text-sm font-medium mb-5">
                    Your project review is now live across the website.
                  </div>

                  <div className="flex flex-col gap-3">
                    <Link
                      to={`/projects/${publishedProject.slug}`}
                      className="inline-flex items-center justify-between px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] bg-[#26352F] text-[#F6F4EF] rounded-[4px] hover:bg-[#1D2924] transition-colors"
                    >
                      <span>View New Project Page</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/"
                      className="inline-flex items-center justify-between px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] border border-[#E9E6DE] text-[#343A37] rounded-[4px] hover:border-[#26352F] transition-colors"
                    >
                      <span>See It on Homepage &amp; Map</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
