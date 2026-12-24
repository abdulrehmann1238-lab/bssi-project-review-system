import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Compass, Layers, MessageSquareQuote, Sparkles } from 'lucide-react';
import { useProjects } from '../context/ProjectContext';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectMap } from '../components/ProjectMap';
import { ProjectCarousel } from '../components/ProjectCarousel';
import { ContactForm } from '../components/ContactForm';
import { SafeImage } from '../components/SafeImage';

function AnimatedCounter({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 700;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            setCount(Math.round(progress * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  useEffect(() => {
    if (hasAnimated.current) {
      setCount(target);
    }
  }, [target]);

  return <span ref={ref}>{count}</span>;
}

export const Home: React.FC = () => {
  const { projects, stats } = useProjects();

  const featuredProject = projects[0];
  const supportingProjects = projects.slice(1, 3);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center overflow-hidden bg-[#26352F]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85"
            alt="Completed architectural residence"
            className="w-full h-full object-cover scale-[1.03] transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1D2924]/70 via-[#26352F]/55 to-[#1D2924]/80" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-24 pb-20 text-center">
          <p className="animate-fade-up text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#B68D66] mb-5">
            BUILT ON EXPERIENCE. BACKED BY TRUST.
          </p>

          <h1 className="animate-fade-up font-serif-display text-4xl sm:text-5xl md:text-6xl lg:text-[64px] text-white leading-[1.08] tracking-tight max-w-4xl mx-auto mb-6">
            Every Project Has a Story. Every Location Has a Review.
          </h1>

          <p className="animate-fade-up text-base sm:text-lg text-[#F6F4EF]/85 max-w-2xl mx-auto leading-relaxed mb-10">
            Explore completed projects, discover the neighborhoods we&apos;ve served, and
            hear directly from the clients who trusted us with their projects.
          </p>

          <div className="animate-fade-up flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/reviews"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#F6F4EF] text-[#26352F] rounded-[4px] hover:bg-white active:scale-[0.98] transition-all"
            >
              <span>Explore Project Reviews</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => scrollToSection('locations-map')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium border border-[#F6F4EF]/40 text-white rounded-[4px] hover:bg-white/10 active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Discover Our Locations</span>
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          type="button"
          onClick={() => scrollToSection('brand-statement')}
          aria-label="Scroll to introduction"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#F6F4EF]/70 hover:text-white transition-colors flex flex-col items-center gap-1.5 cursor-pointer"
        >
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </button>
      </section>

      {/* SECTION 2: INTRODUCTION / BRAND STATEMENT */}
      <section id="brand-statement" className="py-20 sm:py-28 bg-[#F6F4EF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-[6px] overflow-hidden border border-[#E9E6DE] bg-[#E9E6DE]">
                <SafeImage
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80"
                  alt="Architectural craftsmanship by BSSI"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Our Philosophy"
                title="Real Projects. Real Places. Real Experiences."
                subtitle="Every completed project represents a commitment, a collaboration, and a result worth sharing. Explore our project reviews to discover the work we've completed and the experiences of the clients behind them."
              />

              <div className="mt-10 pt-8 border-t border-[#E9E6DE] grid grid-cols-3 gap-6">
                <div>
                  <div className="font-serif-display text-3xl sm:text-4xl text-[#26352F]">
                    <AnimatedCounter target={stats.completedProjects} />
                  </div>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#777B75] mt-1.5">
                    Completed Projects
                  </p>
                </div>

                <div>
                  <div className="font-serif-display text-3xl sm:text-4xl text-[#26352F]">
                    <AnimatedCounter target={stats.locationsServed} />
                  </div>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#777B75] mt-1.5">
                    Locations Served
                  </p>
                </div>

                <div>
                  <div className="font-serif-display text-3xl sm:text-4xl text-[#26352F]">
                    <AnimatedCounter target={stats.clientExperiences} />
                  </div>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#777B75] mt-1.5">
                    Client Experiences
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: PROJECT DISCOVERY */}
      <section id="project-discovery" className="py-20 sm:py-28 bg-white border-y border-[#E9E6DE]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Project Discovery"
              title="Explore Our Recent Projects"
              subtitle="A closer look at the projects, places, and experiences that define our work."
            />
            <div className="flex flex-col items-start md:items-end gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-medium bg-[#E9EEE8] text-[#26352F] rounded-[4px]">
                <Layers className="w-3.5 h-3.5 text-[#B68D66]" />
                One reusable template. Every project automatically populated.
              </span>
              <Link
                to="/reviews"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#26352F] hover:text-[#B68D66] transition-colors"
              >
                <span>View All Project Reviews</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="space-y-8">
            {featuredProject && <ProjectCard project={featuredProject} featured />}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {supportingProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE HOMEPAGE PROJECT MAP */}
      <section id="locations-map" className="py-20 sm:py-28 bg-[#F6F4EF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-12">
            <SectionHeading
              eyebrow="Interactive Map"
              title="Good Work Happens Everywhere."
              subtitle="Explore the communities where our projects have made an impact. Click any marker or neighborhood to preview the project."
            />
          </div>

          <ProjectMap projects={projects} mode="multi" />
        </div>
      </section>

      {/* SECTION 5: CLIENT REVIEWS CAROUSEL */}
      <section className="py-20 sm:py-28 bg-white border-y border-[#E9E6DE]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Client Stories"
              title="What Our Clients Have to Say"
              subtitle="Every project is better understood through the experience of the people behind it."
            />
            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#26352F] hover:text-[#B68D66] transition-colors shrink-0"
            >
              <span>Browse All Reviews</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <ProjectCarousel projects={projects} />
        </div>
      </section>

      {/* SECTION 6: HOW OUR PROJECT REVIEWS WORK */}
      <section className="py-20 sm:py-28 bg-[#F6F4EF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-14">
            <SectionHeading
              eyebrow="How It Works"
              title="Discover. Explore. Experience."
              align="center"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-[#E9E6DE] rounded-[6px] p-8">
              <div className="flex items-center justify-between mb-6">
                <span className="font-serif-display text-3xl text-[#B68D66]">01</span>
                <Layers className="w-5 h-5 text-[#26352F]" />
              </div>
              <h3 className="font-serif-display text-2xl text-[#343A37] mb-3">
                Discover Projects
              </h3>
              <p className="text-sm text-[#777B75] leading-relaxed">
                Browse completed projects and client experiences, all dynamically
                populated from a single structured project record.
              </p>
            </div>

            <div className="bg-white border border-[#E9E6DE] rounded-[6px] p-8">
              <div className="flex items-center justify-between mb-6">
                <span className="font-serif-display text-3xl text-[#B68D66]">02</span>
                <Compass className="w-5 h-5 text-[#26352F]" />
              </div>
              <h3 className="font-serif-display text-2xl text-[#343A37] mb-3">
                Explore Locations
              </h3>
              <p className="text-sm text-[#777B75] leading-relaxed">
                Find projects across the communities we serve with synchronized
                multi-pin maps and location-aware metadata.
              </p>
            </div>

            <div className="bg-white border border-[#E9E6DE] rounded-[6px] p-8">
              <div className="flex items-center justify-between mb-6">
                <span className="font-serif-display text-3xl text-[#B68D66]">03</span>
                <MessageSquareQuote className="w-5 h-5 text-[#26352F]" />
              </div>
              <h3 className="font-serif-display text-2xl text-[#343A37] mb-3">
                Read Real Experiences
              </h3>
              <p className="text-sm text-[#777B75] leading-relaxed">
                Discover the story and feedback behind every project on dedicated,
                SEO-ready project review pages.
              </p>
            </div>
          </div>

          {/* Interactive Simulator Callout */}
          <div className="mt-12 bg-[#E9EEE8] border border-[#E9E6DE] rounded-[6px] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-[4px] bg-[#26352F] text-[#F6F4EF] flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-[#B68D66]" />
              </div>
              <div>
                <h3 className="font-serif-display text-xl text-[#26352F]">
                  See How New Projects Go Live
                </h3>
                <p className="text-sm text-[#343A37]/80 mt-1">
                  Test the interactive publishing simulator to watch a new project
                  automatically update cards, the review carousel, and the map.
                </p>
              </div>
            </div>
            <Link
              to="/publishing-demo"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] bg-[#26352F] text-[#F6F4EF] rounded-[4px] hover:bg-[#1D2924] transition-colors shrink-0"
            >
              <span>Try Publishing Simulator</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7: FINAL CTA */}
      <section className="py-20 sm:py-24 bg-[#26352F] text-white">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B68D66] mb-4">
            Start Your Project
          </p>
          <h2 className="font-serif-display text-3xl sm:text-5xl text-white mb-4">
            Have a Project in Mind?
          </h2>
          <p className="text-base sm:text-lg text-[#F6F4EF]/80 mb-8 max-w-xl mx-auto">
            Let&apos;s start a conversation about your next project.
          </p>
          <button
            type="button"
            onClick={() => scrollToSection('contact-section')}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#F6F4EF] text-[#26352F] rounded-[4px] hover:bg-white active:scale-[0.98] transition-all cursor-pointer"
          >
            <span>Get in Touch</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <ContactForm />
    </main>
  );
};
