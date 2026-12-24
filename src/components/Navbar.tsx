import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleAnchorNav = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navTextClass =
    isHome && !scrolled
      ? 'text-[#F6F4EF]/95 hover:text-white'
      : 'text-[#343A37] hover:text-[#26352F]';

  const navBgClass =
    isHome && !scrolled
      ? 'bg-transparent border-transparent'
      : 'bg-[#F6F4EF]/95 backdrop-blur-md border-[#E9E6DE] shadow-[0_2px_16px_rgba(38,53,47,0.04)]';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 border-b transition-all duration-300 ${navBgClass}`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        {/* Left: BSSI Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group"
          aria-label="BSSI Home"
        >
          <span
            className={`font-serif-display text-2xl sm:text-[26px] tracking-tight transition-colors ${
              isHome && !scrolled ? 'text-white' : 'text-[#26352F]'
            }`}
          >
            BSSI
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#B68D66] transition-transform duration-300 group-hover:scale-125" />
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
          <Link
            to="/"
            className={`relative text-[14px] font-medium tracking-wide transition-colors py-1 group ${navTextClass}`}
          >
            Home
            <span
              className={`absolute bottom-0 left-0 h-[1.5px] bg-[#B68D66] transition-all duration-300 ${
                location.pathname === '/' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}
            />
          </Link>

          <button
            type="button"
            onClick={() => handleAnchorNav('project-discovery')}
            className={`relative text-[14px] font-medium tracking-wide transition-colors py-1 group cursor-pointer ${navTextClass}`}
          >
            Our Projects
            <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#B68D66] transition-all duration-300 group-hover:w-full" />
          </button>

          <Link
            to="/reviews"
            className={`relative text-[14px] font-medium tracking-wide transition-colors py-1 group ${navTextClass}`}
          >
            Project Reviews
            <span
              className={`absolute bottom-0 left-0 h-[1.5px] bg-[#B68D66] transition-all duration-300 ${
                location.pathname.startsWith('/reviews') || location.pathname.startsWith('/projects')
                  ? 'w-full'
                  : 'w-0 group-hover:w-full'
              }`}
            />
          </Link>

          <button
            type="button"
            onClick={() => handleAnchorNav('locations-map')}
            className={`relative text-[14px] font-medium tracking-wide transition-colors py-1 group cursor-pointer ${navTextClass}`}
          >
            Locations
            <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#B68D66] transition-all duration-300 group-hover:w-full" />
          </button>

          <Link
            to="/publishing-demo"
            className={`relative text-[14px] font-medium tracking-wide transition-colors py-1 group ${navTextClass}`}
          >
            Publishing Demo
            <span
              className={`absolute bottom-0 left-0 h-[1.5px] bg-[#B68D66] transition-all duration-300 ${
                location.pathname === '/publishing-demo' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}
            />
          </Link>

          <button
            type="button"
            onClick={() => handleAnchorNav('contact-section')}
            className={`relative text-[14px] font-medium tracking-wide transition-colors py-1 group cursor-pointer ${navTextClass}`}
          >
            Contact
            <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#B68D66] transition-all duration-300 group-hover:w-full" />
          </button>
        </nav>

        {/* Right: CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleAnchorNav('contact-section')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium tracking-wide rounded-[4px] transition-all duration-200 active:scale-[0.98] cursor-pointer ${
              isHome && !scrolled
                ? 'bg-[#F6F4EF] text-[#26352F] hover:bg-white'
                : 'bg-[#26352F] text-[#F6F4EF] hover:bg-[#1D2924]'
            }`}
          >
            Discuss Your Project
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`lg:hidden p-2 rounded-[4px] transition-colors cursor-pointer ${
            isHome && !scrolled ? 'text-white hover:bg-white/10' : 'text-[#26352F] hover:bg-[#E9E6DE]/60'
          }`}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out bg-[#F6F4EF] border-b border-[#E9E6DE] ${
          mobileOpen ? 'max-h-[460px] opacity-100' : 'max-h-0 opacity-0 border-b-0'
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-4">
          <Link
            to="/"
            className="text-base font-medium text-[#343A37] hover:text-[#26352F] py-1"
          >
            Home
          </Link>
          <button
            type="button"
            onClick={() => handleAnchorNav('project-discovery')}
            className="text-left text-base font-medium text-[#343A37] hover:text-[#26352F] py-1 cursor-pointer"
          >
            Our Projects
          </button>
          <Link
            to="/reviews"
            className="text-base font-medium text-[#343A37] hover:text-[#26352F] py-1"
          >
            Project Reviews
          </Link>
          <button
            type="button"
            onClick={() => handleAnchorNav('locations-map')}
            className="text-left text-base font-medium text-[#343A37] hover:text-[#26352F] py-1 cursor-pointer"
          >
            Locations
          </button>
          <Link
            to="/publishing-demo"
            className="text-base font-medium text-[#343A37] hover:text-[#26352F] py-1"
          >
            Publishing Demo
          </Link>
          <button
            type="button"
            onClick={() => handleAnchorNav('contact-section')}
            className="text-left text-base font-medium text-[#343A37] hover:text-[#26352F] py-1 cursor-pointer"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => handleAnchorNav('contact-section')}
            className="mt-2 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#26352F] text-[#F6F4EF] rounded-[4px] hover:bg-[#1D2924] transition-colors cursor-pointer"
          >
            Discuss Your Project
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
