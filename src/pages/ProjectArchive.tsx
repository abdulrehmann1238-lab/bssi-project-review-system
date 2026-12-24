import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useProjects } from '../context/ProjectContext';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';

type SortOption = 'newest' | 'oldest' | 'name';

export const ProjectArchive: React.FC = () => {
  const { projects } = useProjects();

  const [searchQuery, setSearchQuery] = useState('');
  const [cityFilter, setCityFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [stateFilter, setStateFilter] = useState('All');
  const [zipFilter, setZipFilter] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  const cities = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.project_city)))],
    [projects]
  );
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.project_category)))],
    [projects]
  );
  const states = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.project_state)))],
    [projects]
  );
  const zips = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.project_zip)))],
    [projects]
  );

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    cityFilter !== 'All' ||
    categoryFilter !== 'All' ||
    stateFilter !== 'All' ||
    zipFilter !== 'All';

  const clearFilters = () => {
    setSearchQuery('');
    setCityFilter('All');
    setCategoryFilter('All');
    setStateFilter('All');
    setZipFilter('All');
  };

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = projects.filter((p) => {
      if (cityFilter !== 'All' && p.project_city !== cityFilter) return false;
      if (categoryFilter !== 'All' && p.project_category !== categoryFilter) return false;
      if (stateFilter !== 'All' && p.project_state !== stateFilter) return false;
      if (zipFilter !== 'All' && p.project_zip !== zipFilter) return false;

      if (q) {
        const haystack = [
          p.title,
          p.project_city,
          p.project_state,
          p.project_zip,
          p.project_summary,
          p.review_excerpt,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'newest') {
        return b.completion_date.localeCompare(a.completion_date);
      }
      if (sortBy === 'oldest') {
        return a.completion_date.localeCompare(b.completion_date);
      }
      return a.title.localeCompare(b.title);
    });
  }, [projects, searchQuery, cityFilter, categoryFilter, stateFilter, zipFilter, sortBy]);

  return (
    <main className="pt-28 pb-24 bg-[#F6F4EF] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="mb-12">
          <SectionHeading
            eyebrow="Portfolio Archive"
            title="Project Reviews"
            subtitle="Explore completed projects, discover their locations, and hear about the experiences behind the work."
          />
        </div>

        {/* Search & Filters Bar */}
        <div className="bg-white border border-[#E9E6DE] rounded-[6px] p-5 sm:p-6 mb-10 shadow-[0_4px_20px_rgba(38,53,47,0.03)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Search Input */}
            <div className="lg:col-span-4 relative">
              <Search className="w-4 h-4 text-[#777B75] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, city, ZIP, or keyword..."
                aria-label="Search project reviews"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F6F4EF]/60 border border-[#E9E6DE] rounded-[4px] focus:outline-none focus:border-[#26352F] transition-colors"
              />
            </div>

            {/* Filters */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <select
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                aria-label="Filter by city"
                className="px-3 py-2.5 text-sm bg-[#F6F4EF]/60 border border-[#E9E6DE] rounded-[4px] text-[#343A37] focus:outline-none focus:border-[#26352F]"
              >
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'All Cities' : c}
                  </option>
                ))}
              </select>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                aria-label="Filter by project type"
                className="px-3 py-2.5 text-sm bg-[#F6F4EF]/60 border border-[#E9E6DE] rounded-[4px] text-[#343A37] focus:outline-none focus:border-[#26352F]"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'All Project Types' : c}
                  </option>
                ))}
              </select>

              <select
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                aria-label="Filter by state"
                className="px-3 py-2.5 text-sm bg-[#F6F4EF]/60 border border-[#E9E6DE] rounded-[4px] text-[#343A37] focus:outline-none focus:border-[#26352F]"
              >
                {states.map((s) => (
                  <option key={s} value={s}>
                    {s === 'All' ? 'All States' : s}
                  </option>
                ))}
              </select>

              <select
                value={zipFilter}
                onChange={(e) => setZipFilter(e.target.value)}
                aria-label="Filter by ZIP code"
                className="px-3 py-2.5 text-sm bg-[#F6F4EF]/60 border border-[#E9E6DE] rounded-[4px] text-[#343A37] focus:outline-none focus:border-[#26352F]"
              >
                {zips.map((z) => (
                  <option key={z} value={z}>
                    {z === 'All' ? 'All ZIP Codes' : z}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Bottom Bar: Result Count, Clear, Sort */}
          <div className="mt-4 pt-4 border-t border-[#E9E6DE] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs text-[#777B75]">
              <span className="font-medium text-[#343A37]">
                Showing {filteredProjects.length} of {projects.length} projects
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1 text-[#26352F] font-medium hover:text-[#B68D66] transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear Filters
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#777B75]" />
              <label htmlFor="sort-select" className="text-xs text-[#777B75]">
                Sort by:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="text-xs font-medium text-[#343A37] bg-transparent border border-[#E9E6DE] rounded-[4px] px-2.5 py-1.5 focus:outline-none focus:border-[#26352F]"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="name">Project Name</option>
              </select>
            </div>
          </div>
        </div>

        {/* Project Grid or Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="bg-white border border-[#E9E6DE] rounded-[6px] py-16 px-6 text-center max-w-xl mx-auto">
            <p className="font-serif-display text-2xl text-[#343A37] mb-2">
              No Matching Projects Found
            </p>
            <p className="text-sm text-[#777B75] mb-6">
              Try adjusting your search terms or clearing the active location filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#26352F] text-[#F6F4EF] rounded-[4px] hover:bg-[#1D2924] transition-colors cursor-pointer"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};
