export type ProjectCategory =
  | 'Residential'
  | 'Exterior'
  | 'Remodeling'
  | 'Commercial'
  | 'Property Improvement';

export interface ProjectRecord {
  id: string;
  slug: string;
  title: string;
  project_city: string;
  project_state: string;
  project_zip: string;
  project_address: string;
  latitude: number;
  longitude: number;
  project_category: ProjectCategory;
  featured_image: string;
  secondary_image?: string;
  image_caption: string;
  review_excerpt: string;
  project_summary: string;
  about_bssi: string;
  client_review: string;
  client_name: string;
  completion_date: string;
  rating: number;
  is_demo_published?: boolean;
}

export interface NewProjectInput {
  title: string;
  project_city: string;
  project_state: string;
  project_zip: string;
  project_address: string;
  project_category: ProjectCategory;
  project_summary: string;
  client_review: string;
  client_name: string;
  featured_image: string;
}
