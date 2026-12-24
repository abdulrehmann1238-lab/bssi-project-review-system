import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MapPin, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchorNav = (sectionId: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#26352F] text-[#F6F4EF] border-t border-[#1D2924]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="font-serif-display text-3xl tracking-tight text-white">
                BSSI
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#B68D66]" />
            </div>
            <p className="text-sm text-[#F6F4EF]/75 leading-relaxed max-w-sm mb-6">
              An interactive frontend demonstration of a dynamic, geo-targeted project review
              ecosystem designed for WordPress, Elementor Pro, ACF, and WP Go Maps Pro.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-[#B68D66] tracking-wider uppercase">
              <MapPin className="w-3.5 h-3.5" />
              <span>Serving Southern Nevada Communities (Demo)</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-sans-ui text-xs font-semibold uppercase tracking-[0.16em] text-[#B68D66] mb-4">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm text-[#F6F4EF]/80">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-white transition-colors">
                  Project Reviews
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchorNav('locations-map')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Locations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchorNav('contact-section')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* System Demo Column */}
          <div className="md:col-span-4">
            <h3 className="font-sans-ui text-xs font-semibold uppercase tracking-[0.16em] text-[#B68D66] mb-4">
              Ecosystem Demonstration
            </h3>
            <p className="text-sm text-[#F6F4EF]/75 leading-relaxed mb-5">
              Test how publishing a single project record automatically populates cards,
              location maps, and SEO-ready detail pages.
            </p>
            <Link
              to="/publishing-demo"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium uppercase tracking-wider bg-[#B68D66] text-[#26352F] rounded-[4px] hover:bg-[#c59d76] transition-colors"
            >
              Launch Publishing Simulator
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F6F4EF]/60">
          <p>© {new Date().getFullYear()} BSSI Demonstration. Fictional sample data for presentation purposes.</p>
          <p>WordPress + Elementor Pro + ACF + WP Go Maps Pro Architecture</p>
        </div>
      </div>
    </footer>
  );
};
