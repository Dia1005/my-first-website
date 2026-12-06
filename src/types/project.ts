/** A portfolio case study. Only real work: see PROJECT.md §6.3 and §28.6. */
export interface Project {
  slug: string;
  title: string;
  /** e.g. "Landing Page", "Corporate Website" */
  category: string;
  /** One or two sentences: what the task was. */
  description: string;
  /** Work performed, e.g. ["Дизайн", "Разработка"] */
  services: string[];
  /** Path under /public, e.g. /images/projects/name/thumb.webp */
  thumbnail: string;
  cover: string;
  gallery: string[];
  /** Optional long-form sections. A section without content is not rendered. */
  task?: string;
  goal?: string;
  concept?: string;
  solutions?: string[];
  /** Adaptive screenshots (mobile / tablet). */
  responsive?: string[];
  /** Only confirmed results. Leave empty otherwise. */
  result?: string;
  /** Live site URL, if public. */
  url?: string;
  year?: number;
  published: boolean;
  /** English text for the /en/ site. Fields left out fall back to the Russian ones. */
  en?: Partial<Pick<Project, 'title' | 'category' | 'description' | 'services' | 'task' | 'goal' | 'concept' | 'solutions' | 'result'>>;
}
