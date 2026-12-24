import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  MapPin,
  Quote,
  Star,
  Tag,
} from 'lucide-react';
import { useProjects } from '../context/ProjectContext';
import { generateLocationHeading } from '../data/projects';
import { SafeImage } from '../components/SafeImage';
import { ProjectMap } from '../components/ProjectMap';
import { ProjectCard } from '../components/ProjectCard';

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { projects } = useProjects();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? projects[currentIndex] : projects[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!project) {
    return null;
  }

  const prevProject =
    currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject =
    currentIndex >= 0 && currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : projects[0];

  const relatedProjects = projects
    .filter((p) => p.id !== project.id)
    .slice(0, 3);

  const locationHeading = generateLocationHeading(
    project.project_city,
    project.project_state
  );

  return (
    <main className="pt-20 bg-[#F6F4EF] min-h-screen">
      {/* A. Breadcrumb Navigation */}
      <div className="bg-white border-b border-[#E9E6DE]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center gap-2 text-xs text-[#777B75]">
          <Link to="/" className="hover:text-[#26352F] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/reviews" className="hover:text-[#26352F] transition-colors">
            Project Reviews
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#343A37] font-medium truncate">{project.title}</span>
        </div>
      </div>

      {/* B. Project Hero */}
      <section className="bg-white border-b border-[#E9E6DE] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] bg-[#E9EEE8] text-[#26352F] rounded-[3px]">
                {project.project_category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#777B75]">
                <MapPin className="w-3.5 h-3.5 text-[#B68D66]" />
                Completed Project in {project.project_city}, {project.project_state}{' '}
                {project.project_zip}
              </span>
            </div>

            <h1 className="font-serif-display text-3xl sm:text-5xl text-[#343A37] leading-[1.12] tracking-tight mb-4">
              {project.title}
            </h1>

            <p className="text-base sm:text-lg text-[#777B75]">{locationHeading}</p>
          </div>

          {/* D. Featured Image + Dynamic Location-Aware Caption */}
          <figure className="rounded-[6px] overflow-hidden border border-[#E9E6DE] bg-[#E9E6DE]">
            <div className="aspect-[16/9] max-h-[560px] w-full overflow-hidden">
              <SafeImage
                src={project.featured_image}
                alt={project.image_caption}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="bg-[#F6F4EF] px-5 py-3 text-xs text-[#777B75] border-t border-[#E9E6DE] flex items-center justify-between gap-4">
              <span>{project.image_caption}</span>
              <span className="text-[11px] uppercase tracking-wider text-[#B68D66] font-medium">
                Auto-Generated Caption
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* C. Project Overview & Metadata */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <h2 className="font-serif-display text-2xl sm:text-3xl text-[#343A37] mb-5">
                Project Summary
              </h2>
              <p className="text-base text-[#343A37]/85 leading-relaxed">
                {project.project_summary}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-[#E9E6DE] rounded-[6px] p-6 sm:p-7">
                <h3 className="font-sans-ui text-xs font-semibold uppercase tracking-[0.16em] text-[#B68D66] mb-5">
                  Project Metadata (ACF Fields)
                </h3>
                <dl className="divide-y divide-[#E9E6DE] text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#777B75] flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#B68D66]" /> Location
                    </dt>
                    <dd className="font-medium text-[#343A37] text-right">
                      {project.project_address}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#777B75]">City</dt>
                    <dd className="font-medium text-[#343A37]">{project.project_city}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#777B75]">State</dt>
                    <dd className="font-medium text-[#343A37]">{project.project_state}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#777B75]">ZIP Code</dt>
                    <dd className="font-medium text-[#343A37]">{project.project_zip}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#777B75] flex items-center gap-2">
                      <Tag className="w-3.5 h-3.5 text-[#B68D66]" /> Category
                    </dt>
                    <dd className="font-medium text-[#343A37]">
                      {project.project_category}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#777B75] flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#B68D66]" /> Completed
                    </dt>
                    <dd className="font-medium text-[#343A37]">
                      {project.completion_date}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. About BSSI / Project Information */}
      <section className="py-16 sm:py-20 bg-white border-y border-[#E9E6DE]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-[6px] overflow-hidden border border-[#E9E6DE] bg-[#E9E6DE]">
                <SafeImage
                  src={project.secondary_image || project.featured_image}
                  alt={`BSSI project detail in ${project.project_city}, ${project.project_state}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B68D66] mb-3">
                Project Approach
              </p>
              <h2 className="font-serif-display text-2xl sm:text-3xl text-[#343A37] mb-4">
                About BSSI in {project.project_city}
              </h2>
              <p className="text-base text-[#777B75] leading-relaxed">
                {project.about_bssi}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* F. Client Review Quote */}
      <section className="py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="bg-white border border-[#E9E6DE] rounded-[6px] p-8 sm:p-12 text-center shadow-[0_8px_30px_rgba(38,53,47,0.03)]">
            <Quote className="w-8 h-8 text-[#B68D66] mx-auto mb-5 opacity-80" />
            <div className="flex items-center justify-center gap-1 mb-5">
              {Array.from({ length: project.rating }).map((_, idx) => (
                <Star key={idx} className="w-4 h-4 fill-[#B68D66] text-[#B68D66]" />
              ))}
            </div>
            <blockquote className="font-serif-display text-xl sm:text-2xl text-[#343A37] leading-relaxed mb-6">
              “{project.client_review}”
            </blockquote>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#777B75]">
              {project.client_name} — {project.project_city}, {project.project_state}{' '}
              {project.project_zip}
            </p>
          </div>
        </div>
      </section>

      {/* G. Individual Project Neighborhood Map */}
      <section className="py-16 sm:py-20 bg-white border-y border-[#E9E6DE]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B68D66] mb-2">
                Project Location
              </p>
              <h2 className="font-serif-display text-2xl sm:text-3xl text-[#343A37]">
                {project.project_city}, {project.project_state} {project.project_zip}
              </h2>
            </div>
            <p className="text-xs text-[#777B75]">
              Coordinates: {project.latitude.toFixed(4)}, {project.longitude.toFixed(4)}
            </p>
          </div>

          <ProjectMap
            projects={[project]}
            mode="single"
            selectedProjectId={project.id}
            heightClass="h-[360px] sm:h-[420px]"
          />
        </div>
      </section>

      {/* H. Related Projects */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <h2 className="font-serif-display text-2xl sm:text-3xl text-[#343A37]">
              Related Projects
            </h2>
            <Link
              to="/reviews"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-[#26352F] hover:text-[#B68D66] transition-colors"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedProjects.map((rel) => (
              <ProjectCard key={rel.id} project={rel} />
            ))}
          </div>
        </div>
      </section>

      {/* I. Call to Action */}
      <section className="py-16 bg-[#26352F] text-white">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="font-serif-display text-3xl sm:text-4xl mb-4">
            Thinking About Your Next Project?
          </h2>
          <p className="text-sm sm:text-base text-[#F6F4EF]/80 mb-7">
            Connect with our team to discuss your upcoming renovation or property improvement.
          </p>
          <button
            type="button"
            onClick={() => {
              navigate('/#contact-section');
              setTimeout(() => {
                document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
              }, 120);
            }}
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium bg-[#F6F4EF] text-[#26352F] rounded-[4px] hover:bg-white transition-colors cursor-pointer"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* J. Previous / Next Project Navigation */}
      <div className="bg-white border-t border-[#E9E6DE]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 flex items-center justify-between gap-4">
          <Link
            to={`/projects/${prevProject.slug}`}
            className="group flex items-center gap-3 text-left max-w-[45%]"
          >
            <ArrowLeft className="w-4 h-4 text-[#777B75] group-hover:text-[#26352F] transition-transform group-hover:-translate-x-1 shrink-0" />
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#777B75]">
                Previous Project
              </span>
              <span className="block font-serif-display text-base text-[#343A37] truncate group-hover:text-[#26352F]">
                {prevProject.title}
              </span>
            </div>
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="group flex items-center gap-3 text-right max-w-[45%]"
          >
            <div className="min-w-0">
              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#777B75]">
                Next Project
              </span>
              <span className="block font-serif-display text-base text-[#343A37] truncate group-hover:text-[#26352F]">
                {nextProject.title}
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#777B75] group-hover:text-[#26352F] transition-transform group-hover:translate-x-1 shrink-0" />
          </Link>
        </div>
      </div>
    </main>
  );
};
