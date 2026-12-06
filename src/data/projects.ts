import type { Project } from '../types/project';
import type { Locale } from '../i18n';

/**
 * Real portfolio projects only (PROJECT.md §6.1 block 5, §6.3, §28.6).
 * No real projects yet → the site shows the "portfolio in preparation" state.
 *
 * To add a project: put images in /public/images/projects/<slug>/, add an entry below
 * and set `published: true`.
 * For the English site add an `en: { title, description, … }` block.
 */
export const PROJECTS: Project[] = [];

export const PUBLISHED_PROJECTS = PROJECTS.filter((p) => p.published);

/** Published projects with their text in the given language. */
export const publishedProjects = (l: Locale): Project[] =>
  PUBLISHED_PROJECTS.map((p) => (l === 'en' && p.en ? { ...p, ...p.en } : p));
