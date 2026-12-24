import type { ProjectRecord } from '../types/project';

export const FALLBACK_PROJECT_IMAGE =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80';

export const DEMO_IMAGE_OPTIONS = [
  {
    label: 'Modern Desert Residence',
    url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
  },
  {
    label: 'Architectural Exterior',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
  },
  {
    label: 'Contemporary Living Space',
    url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
  },
  {
    label: 'Custom Kitchen & Interior',
    url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80',
  },
];

export function generateImageCaption(city: string, state: string, zip: string): string {
  return `Completed project in ${city}, ${state} ${zip}.`;
}

export function generateLocationHeading(city: string, state: string): string {
  const stateFull = state.toUpperCase() === 'NV' ? 'Nevada' : state;
  return `Explore Our Completed Project in ${city}, ${stateFull}.`;
}

export function generateSlug(title: string, city: string): string {
  return `${title}-${city}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export const INITIAL_PROJECTS: ProjectRecord[] = [
  {
    id: 'project-001',
    slug: 'residential-exterior-renovation-henderson',
    title: 'Residential Exterior Renovation',
    project_city: 'Henderson',
    project_state: 'NV',
    project_zip: '89052',
    project_address: 'Seven Hills, Henderson, NV 89052',
    latitude: 35.9862,
    longitude: -115.0956,
    project_category: 'Exterior',
    featured_image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
    secondary_image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    image_caption: generateImageCaption('Henderson', 'NV', '89052'),
    review_excerpt:
      'A smooth and professional experience from beginning to end. The exterior transformation exceeded every expectation.',
    project_summary:
      'A comprehensive architectural exterior renovation in Henderson, NV 89052. The scope included custom stucco resurfacing, thermally broken architectural window replacements, natural stone veneer accents, and integrated desert-modern patio shading designed to withstand Southern Nevada summers.',
    about_bssi:
      'BSSI approached this Henderson residence with a focus on structural longevity, thermal efficiency, and timeless desert-modern curb appeal. Every material was selected to complement the surrounding Seven Hills landscape while delivering lasting value.',
    client_review:
      'Working with BSSI was effortless from our first consultation. Their crew was punctual, communicative, and meticulous about every architectural detail. Our home looks completely renewed, and neighbors in Henderson still stop to ask who handled the exterior.',
    client_name: 'Marcus & Elena Vance (Sample Client)',
    completion_date: '2026-10-15',
    rating: 5,
  },
  {
    id: 'project-002',
    slug: 'modern-home-improvement-las-vegas',
    title: 'Modern Home Improvement',
    project_city: 'Las Vegas',
    project_state: 'NV',
    project_zip: '89123',
    project_address: 'Silverado Ranch, Las Vegas, NV 89123',
    latitude: 36.0395,
    longitude: -115.1489,
    project_category: 'Residential',
    featured_image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
    secondary_image:
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
    image_caption: generateImageCaption('Las Vegas', 'NV', '89123'),
    review_excerpt:
      'Clear timelines, transparent pricing, and craftsmanship that completely elevated our main living spaces.',
    project_summary:
      'An interior and structural modernization project in Las Vegas, NV 89123. BSSI opened the primary living-to-kitchen sightlines, installed wide-plank European white oak flooring, custom millwork cabinetry, and energy-efficient recessed architectural lighting.',
    about_bssi:
      'In Las Vegas, BSSI specializes in transforming dated floor plans into cohesive, light-filled living environments. Our project management team coordinated structural engineering, permitting, and finish carpentry under one unified schedule.',
    client_review:
      'We had heard horror stories about renovations, so we were cautious. BSSI proved us wrong at every milestone. They kept the job site spotless, hit every scheduled inspection, and delivered a modern home we genuinely love coming back to.',
    client_name: 'David Morales (Sample Client)',
    completion_date: '2026-09-22',
    rating: 5,
  },
  {
    id: 'project-003',
    slug: 'premium-property-renovation-summerlin',
    title: 'Premium Property Renovation',
    project_city: 'Summerlin',
    project_state: 'NV',
    project_zip: '89134',
    project_address: 'The Hills, Summerlin, NV 89134',
    latitude: 36.1852,
    longitude: -115.3041,
    project_category: 'Remodeling',
    featured_image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
    secondary_image:
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80',
    image_caption: generateImageCaption('Summerlin', 'NV', '89134'),
    review_excerpt:
      'Architectural precision and thoughtful communication made this Summerlin renovation a standout experience.',
    project_summary:
      'A full-scale property renovation in Summerlin, NV 89134 featuring a redesigned indoor-outdoor entertaining pavilion, multi-slide glass wall systems, custom travertine hardscaping, and a complete primary suite remodel.',
    about_bssi:
      'Summerlin properties demand a high standard of architectural restraint and HOA-compliant execution. BSSI managed all design approvals and delivered a seamless indoor-outdoor transition tailored to the desert climate.',
    client_review:
      'From the architectural planning phase to the final walkthrough in Summerlin, BSSI operated with remarkable professionalism. Every detail—from the stone transitions to the custom glass sliders—was executed with care.',
    client_name: 'Catherine & Paul Sterling (Sample Client)',
    completion_date: '2026-08-30',
    rating: 5,
  },
  {
    id: 'project-004',
    slug: 'residential-remodeling-project-north-las-vegas',
    title: 'Residential Remodeling Project',
    project_city: 'North Las Vegas',
    project_state: 'NV',
    project_zip: '89031',
    project_address: 'Aliante, North Las Vegas, NV 89031',
    latitude: 36.2591,
    longitude: -115.1742,
    project_category: 'Remodeling',
    featured_image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80',
    secondary_image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    image_caption: generateImageCaption('North Las Vegas', 'NV', '89031'),
    review_excerpt:
      'Reliable scheduling and attentive project leads turned a complex remodel into a stress-free process.',
    project_summary:
      'A complete kitchen, bath, and utility wing remodel in North Las Vegas, NV 89031. The project introduced custom quartz waterfall islands, upgraded plumbing and electrical infrastructure, and acoustic insulation throughout.',
    about_bssi:
      'BSSI brings the same disciplined craftsmanship to every neighborhood we serve. In North Las Vegas, our team focused on maximizing functional square footage while upgrading core building systems for long-term reliability.',
    client_review:
      'Our project manager kept us updated every single week. There were no surprise change orders, and the finished kitchen and bathrooms feel like a custom-built home. We would gladly recommend BSSI to anyone in North Las Vegas.',
    client_name: 'Sandra Jenkins (Sample Client)',
    completion_date: '2026-07-18',
    rating: 5,
  },
  {
    id: 'project-005',
    slug: 'home-exterior-upgrade-enterprise',
    title: 'Home Exterior Upgrade',
    project_city: 'Enterprise',
    project_state: 'NV',
    project_zip: '89141',
    project_address: 'Southern Highlands, Enterprise, NV 89141',
    latitude: 35.9964,
    longitude: -115.2078,
    project_category: 'Exterior',
    featured_image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80',
    secondary_image:
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
    image_caption: generateImageCaption('Enterprise', 'NV', '89141'),
    review_excerpt:
      'Elevated curb appeal and durable desert-ready finishes delivered right on schedule.',
    project_summary:
      'An architectural facade and outdoor living upgrade in Enterprise, NV 89141. Scope included custom steel-framed pergola construction, low-voltage architectural landscape lighting, and a full exterior elastomeric coating system.',
    about_bssi:
      'For this Enterprise property, BSSI paired clean geometric lines with durable exterior materials engineered for high UV exposure. The result is an inviting outdoor living space that extends the home’s usable footprint.',
    client_review:
      'The new pergola and exterior lighting completely changed how we use our backyard. BSSI’s crew respected our property, worked cleanly, and finished right on the promised date.',
    client_name: 'Robert & Hannah Kim (Sample Client)',
    completion_date: '2026-06-12',
    rating: 5,
  },
  {
    id: 'project-006',
    slug: 'property-improvement-project-boulder-city',
    title: 'Property Improvement Project',
    project_city: 'Boulder City',
    project_state: 'NV',
    project_zip: '89005',
    project_address: 'Historic District, Boulder City, NV 89005',
    latitude: 35.9786,
    longitude: -114.8325,
    project_category: 'Property Improvement',
    featured_image:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=80',
    secondary_image:
      'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1200&q=80',
    image_caption: generateImageCaption('Boulder City', 'NV', '89005'),
    review_excerpt:
      'Thoughtful restoration and modern structural upgrades that honored the character of our Boulder City home.',
    project_summary:
      'A careful property improvement and structural restoration in Boulder City, NV 89005. BSSI reinforced the covered porch framing, upgraded exterior masonry, and installed custom-matched architectural trim.',
    about_bssi:
      'Working in Boulder City requires sensitivity to local architectural character. BSSI combined modern building science with classic proportions to preserve the home’s charm while improving energy performance.',
    client_review:
      'BSSI understood immediately that we wanted to modernize our home without losing its character. Their attention to detail and steady communication made the entire Boulder City project a pleasure.',
    client_name: 'Thomas & Claire Bennett (Sample Client)',
    completion_date: '2026-05-04',
    rating: 5,
  },
];
