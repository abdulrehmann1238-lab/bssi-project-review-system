import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProjectRecord } from '../types/project';
import { ReviewCard } from './ReviewCard';

interface ProjectCarouselProps {
  projects: ProjectRecord[];
}

export const ProjectCarousel: React.FC<ProjectCarouselProps> = ({ projects }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);

    const cardWidth = el.firstElementChild?.clientWidth ?? 340;
    const idx = Math.round(el.scrollLeft / (cardWidth + 24));
    setActiveIndex(Math.min(Math.max(idx, 0), projects.length - 1));
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [projects.length]);

  const scrollByCard = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth ?? 340;
    const distance = (cardWidth + 24) * (direction === 'next' ? 1 : -1);
    el.scrollBy({ left: distance, behavior: 'smooth' });
  };

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth ?? 340;
    el.scrollTo({ left: index * (cardWidth + 24), behavior: 'smooth' });
  };

  return (
    <div className="relative">
      {/* Carousel Track */}
      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project) => (
          <div
            key={project.id}
            className="snap-start shrink-0 w-[86%] sm:w-[48%] lg:w-[31.8%]"
          >
            <ReviewCard project={project} />
          </div>
        ))}
      </div>

      {/* Controls & Pagination */}
      <div className="mt-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`Go to review ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx
                  ? 'w-7 bg-[#26352F]'
                  : 'w-2 bg-[#E9E6DE] hover:bg-[#B68D66]'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollByCard('prev')}
            disabled={!canScrollPrev}
            aria-label="Previous review"
            className="w-10 h-10 rounded-[4px] border border-[#E9E6DE] bg-white flex items-center justify-center text-[#26352F] hover:border-[#26352F] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard('next')}
            disabled={!canScrollNext}
            aria-label="Next review"
            className="w-10 h-10 rounded-[4px] border border-[#E9E6DE] bg-white flex items-center justify-center text-[#26352F] hover:border-[#26352F] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
