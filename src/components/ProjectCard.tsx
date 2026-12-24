import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import type { ProjectRecord } from '../types/project';
import { SafeImage } from './SafeImage';

interface ProjectCardProps {
  project: ProjectRecord;
  featured?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, featured = false }) => {
  return (
    <article
      className={`group bg-white border border-[#E9E6DE] rounded-[6px] overflow-hidden transition-all duration-300 hover:border-[#B68D66]/60 hover:shadow-[0_12px_30px_rgba(38,53,47,0.06)] flex flex-col ${
        featured ? 'lg:grid lg:grid-cols-12' : ''
      }`}
    >
      {/* Image */}
      <Link
        to={`/projects/${project.slug}`}
        className={`relative overflow-hidden bg-[#E9E6DE] block ${
          featured ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[380px]' : 'aspect-[16/10]'
        }`}
      >
        <SafeImage
          src={project.featured_image}
          alt={project.image_caption}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] bg-[#F6F4EF]/95 text-[#26352F] rounded-[3px] border border-[#E9E6DE]">
            {project.project_category}
          </span>
          {project.is_demo_published && (
            <span className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] bg-[#26352F] text-[#F6F4EF] rounded-[3px]">
              Newly Published
            </span>
          )}
        </div>
      </Link>

      {/* Content */}
      <div
        className={`p-6 sm:p-7 flex flex-col justify-between ${
          featured ? 'lg:col-span-5 lg:p-9' : 'flex-1'
        }`}
      >
        <div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#777B75] mb-2.5">
            <MapPin className="w-3.5 h-3.5 text-[#B68D66] shrink-0" />
            <span>
              {project.project_city}, {project.project_state} {project.project_zip}
            </span>
          </div>

          <Link to={`/projects/${project.slug}`}>
            <h3
              className={`font-serif-display text-[#343A37] group-hover:text-[#26352F] transition-colors leading-snug ${
                featured ? 'text-2xl sm:text-3xl mb-4' : 'text-xl sm:text-2xl mb-3'
              }`}
            >
              {project.title}
            </h3>
          </Link>

          <p className="text-sm sm:text-[15px] text-[#777B75] leading-relaxed line-clamp-3">
            {project.review_excerpt}
          </p>
        </div>

        <div className="mt-6 pt-5 border-t border-[#E9E6DE] flex items-center justify-between">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#26352F] group-hover:text-[#B68D66] transition-colors"
          >
            <span>View Project</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <span className="text-[11px] text-[#777B75]">{project.completion_date}</span>
        </div>
      </div>
    </article>
  );
};
