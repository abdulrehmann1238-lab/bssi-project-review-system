import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, ArrowRight } from 'lucide-react';
import type { ProjectRecord } from '../types/project';
import { SafeImage } from './SafeImage';

interface ReviewCardProps {
  project: ProjectRecord;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ project }) => {
  return (
    <article className="group bg-white border border-[#E9E6DE] rounded-[6px] p-6 sm:p-7 flex flex-col justify-between h-full transition-all duration-300 hover:border-[#B68D66]/60 hover:shadow-[0_10px_28px_rgba(38,53,47,0.05)]">
      <div>
        {/* Top row: Thumbnail + Client Info */}
        <div className="flex items-center gap-4 mb-5">
          <Link
            to={`/projects/${project.slug}`}
            className="w-16 h-16 rounded-[4px] overflow-hidden bg-[#E9E6DE] shrink-0 block"
          >
            <SafeImage
              src={project.featured_image}
              alt={project.image_caption}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
          <div className="min-w-0">
            <div className="flex items-center gap-0.5 mb-1" aria-label={`${project.rating} out of 5 stars`}>
              {Array.from({ length: project.rating }).map((_, idx) => (
                <Star
                  key={idx}
                  className="w-3.5 h-3.5 fill-[#B68D66] text-[#B68D66]"
                />
              ))}
            </div>
            <p className="text-sm font-medium text-[#343A37] truncate">
              {project.client_name}
            </p>
            <div className="flex items-center gap-1 text-xs text-[#777B75] mt-0.5">
              <MapPin className="w-3 h-3 text-[#B68D66] shrink-0" />
              <span className="truncate">
                {project.project_city}, {project.project_state} {project.project_zip}
              </span>
            </div>
          </div>
        </div>

        <Link to={`/projects/${project.slug}`}>
          <h3 className="font-serif-display text-xl text-[#343A37] group-hover:text-[#26352F] transition-colors mb-2.5">
            {project.title}
          </h3>
        </Link>

        <p className="text-sm text-[#777B75] leading-relaxed italic">
          “{project.review_excerpt}”
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#E9E6DE]">
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#26352F] group-hover:text-[#B68D66] transition-colors"
        >
          <span>Read Full Review</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
};
