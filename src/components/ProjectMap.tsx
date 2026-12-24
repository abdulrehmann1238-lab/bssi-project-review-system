import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import { MapPin, RotateCcw, ArrowRight, Layers } from 'lucide-react';
import type { ProjectRecord } from '../types/project';

interface ProjectMapProps {
  projects: ProjectRecord[];
  mode?: 'multi' | 'single';
  selectedProjectId?: string;
  heightClass?: string;
}

function createMarkerIcon(isSelected: boolean): L.DivIcon {
  const size = isSelected ? 38 : 30;
  const fill = isSelected ? '#B68D66' : '#26352F';
  const stroke = isSelected ? '#26352F' : '#F6F4EF';
  const innerDot = isSelected ? '#26352F' : '#B68D66';

  return L.divIcon({
    className: 'bssi-custom-marker',
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size + 4],
    html: `
      <div style="
        width:${size}px;
        height:${size}px;
        display:flex;
        align-items:center;
        justify-content:center;
        transition:transform 0.2s ease;
        transform:${isSelected ? 'scale(1.12)' : 'scale(1)'};
        filter:drop-shadow(0 4px 8px rgba(38,53,47,0.28));
      ">
        <svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${fill}" stroke="${stroke}" stroke-width="1.5">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
          <circle cx="12" cy="9" r="2.8" fill="${innerDot}" stroke="none"/>
        </svg>
      </div>
    `,
  });
}

export const ProjectMap: React.FC<ProjectMapProps> = ({
  projects,
  mode = 'multi',
  selectedProjectId,
  heightClass = 'h-[440px] lg:h-[540px]',
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const navigate = useNavigate();

  const [cityFilter, setCityFilter] = useState<string>('All');
  const [activeId, setActiveId] = useState<string | null>(
    selectedProjectId ?? (projects[0]?.id ?? null)
  );

  const cities = useMemo(() => {
    const set = new Set(projects.map((p) => p.project_city));
    return ['All', ...Array.from(set)];
  }, [projects]);

  const visibleProjects = useMemo(() => {
    if (mode === 'single' || cityFilter === 'All') return projects;
    return projects.filter((p) => p.project_city === cityFilter);
  }, [projects, cityFilter, mode]);

  // Initialize Leaflet map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    const initialCenter: [number, number] =
      projects.length > 0
        ? [projects[0].latitude, projects[0].longitude]
        : [36.08, -115.15];

    const map = L.map(mapContainerRef.current, {
      center: initialCenter,
      zoom: mode === 'single' ? 13 : 10,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersRef.current.clear();
    };
  }, [mode]);

  // Sync markers with visibleProjects & activeId
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear existing markers
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current.clear();

    visibleProjects.forEach((project) => {
      const isSelected = project.id === activeId;
      const marker = L.marker([project.latitude, project.longitude], {
        icon: createMarkerIcon(isSelected),
      }).addTo(map);

      if (mode === 'multi') {
        const popupEl = document.createElement('div');
        popupEl.innerHTML = `
          <div style="font-family:Inter,sans-serif;">
            <div style="position:relative;height:124px;overflow:hidden;background:#E9E6DE;">
              <img src="${project.featured_image}" alt="${project.image_caption}" style="width:100%;height:100%;object-fit:cover;display:block;" />
              <span style="position:absolute;top:8px;left:8px;background:rgba(246,244,239,0.95);color:#26352F;font-size:10px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;padding:3px 8px;border-radius:3px;">
                ${project.project_category}
              </span>
            </div>
            <div style="padding:14px 16px;">
              <div style="font-size:11px;color:#777B75;margin-bottom:4px;font-weight:500;">
                ${project.project_city}, ${project.project_state} ${project.project_zip}
              </div>
              <div style="font-family:'DM Serif Display',Georgia,serif;font-size:17px;color:#343A37;line-height:1.25;margin-bottom:6px;">
                ${project.title}
              </div>
              <p style="font-size:12px;color:#777B75;line-height:1.45;margin:0 0 12px 0;">
                ${project.review_excerpt.slice(0, 95)}${project.review_excerpt.length > 95 ? '...' : ''}
              </p>
              <button data-project-slug="${project.slug}" style="width:100%;background:#26352F;color:#F6F4EF;border:none;border-radius:4px;padding:8px 12px;font-size:12px;font-weight:500;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;">
                View Project &rarr;
              </button>
            </div>
          </div>
        `;

        const btn = popupEl.querySelector('button[data-project-slug]');
        if (btn) {
          btn.addEventListener('click', () => {
            navigate(`/projects/${project.slug}`);
          });
        }

        marker.bindPopup(popupEl, {
          className: 'bssi-leaflet-popup',
          maxWidth: 290,
        });

        marker.on('click', () => {
          setActiveId(project.id);
        });
      } else {
        marker.bindTooltip(
          `${project.project_city}, ${project.project_state} ${project.project_zip}`,
          { permanent: false, direction: 'top' }
        );
      }

      markersRef.current.set(project.id, marker);
    });

    if (mode === 'single' && visibleProjects[0]) {
      map.setView([visibleProjects[0].latitude, visibleProjects[0].longitude], 13);
    } else if (visibleProjects.length > 1) {
      const bounds = L.latLngBounds(
        visibleProjects.map((p) => [p.latitude, p.longitude] as [number, number])
      );
      map.fitBounds(bounds, { padding: [48, 48], maxZoom: 12 });
    } else if (visibleProjects.length === 1) {
      map.setView([visibleProjects[0].latitude, visibleProjects[0].longitude], 12);
    }
  }, [visibleProjects, activeId, mode, navigate]);

  const handleSelectFromList = (project: ProjectRecord) => {
    setActiveId(project.id);
    const map = mapInstanceRef.current;
    const marker = markersRef.current.get(project.id);
    if (map && marker) {
      map.setView([project.latitude, project.longitude], 12, { animate: true });
      marker.openPopup();
    }
  };

  const handleResetView = () => {
    setCityFilter('All');
    const map = mapInstanceRef.current;
    if (map && projects.length > 0) {
      const bounds = L.latLngBounds(
        projects.map((p) => [p.latitude, p.longitude] as [number, number])
      );
      map.fitBounds(bounds, { padding: [48, 48], maxZoom: 12 });
      map.closePopup();
    }
  };

  if (mode === 'single') {
    return (
      <div className="relative rounded-[6px] overflow-hidden border border-[#E9E6DE] bg-[#E9E6DE]">
        <div ref={mapContainerRef} className={`w-full ${heightClass}`} />
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#E9E6DE] rounded-[6px] overflow-hidden shadow-[0_8px_30px_rgba(38,53,47,0.04)]">
      {/* Top Bar: Filter, Count, Legend, Reset */}
      <div className="px-5 py-4 border-b border-[#E9E6DE] bg-[#F6F4EF]/60 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777B75] mr-1 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#B68D66]" />
            Filter:
          </span>
          {cities.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => setCityFilter(city)}
              className={`px-3 py-1.5 text-xs font-medium rounded-[4px] transition-colors cursor-pointer ${
                cityFilter === city
                  ? 'bg-[#26352F] text-[#F6F4EF]'
                  : 'bg-white text-[#343A37] border border-[#E9E6DE] hover:border-[#B68D66]'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs text-[#777B75]">
          <span className="font-medium text-[#343A37]">
            {visibleProjects.length} {visibleProjects.length === 1 ? 'Location' : 'Locations'}
          </span>
          <div className="hidden sm:flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#26352F]" />
              Completed
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B68D66]" />
              Selected
            </span>
          </div>
          <button
            type="button"
            onClick={handleResetView}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#26352F] bg-white border border-[#E9E6DE] rounded-[4px] hover:border-[#26352F] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Reset View
          </button>
        </div>
      </div>

      {/* Main Map + Synchronized Location List */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8 relative">
          <div ref={mapContainerRef} className={`w-full ${heightClass}`} />
        </div>

        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#E9E6DE] bg-white flex flex-col max-h-[540px]">
          <div className="px-5 py-3.5 border-b border-[#E9E6DE] bg-[#F6F4EF]/40">
            <h3 className="font-sans-ui text-xs font-semibold uppercase tracking-[0.14em] text-[#343A37]">
              Project Locations
            </h3>
          </div>
          <div className="overflow-y-auto divide-y divide-[#E9E6DE] flex-1">
            {visibleProjects.map((project) => {
              const isSelected = project.id === activeId;
              return (
                <div
                  key={project.id}
                  onClick={() => handleSelectFromList(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectFromList(project);
                    }
                  }}
                  className={`p-4 transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                    isSelected ? 'bg-[#E9EEE8]/65' : 'hover:bg-[#F6F4EF]/60'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-xs text-[#777B75] mb-1">
                      <MapPin
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isSelected ? 'text-[#26352F]' : 'text-[#B68D66]'
                        }`}
                      />
                      <span className="truncate">
                        {project.project_city}, {project.project_state} {project.project_zip}
                      </span>
                    </div>
                    <p className="font-serif-display text-base text-[#343A37] leading-snug">
                      {project.title}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/projects/${project.slug}`);
                    }}
                    aria-label={`View ${project.title}`}
                    className="p-2 text-[#26352F] hover:text-[#B68D66] transition-colors shrink-0 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
