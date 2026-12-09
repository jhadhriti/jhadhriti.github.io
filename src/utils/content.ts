import type { SectionId, SiteContent } from '../content/siteContent';

/**
 * Determines whether a content value is present according to the portfolio rendering rule:
 * any empty string, string starting with "TODO:", or empty array is treated as absent.
 */
export function isPresent(value: unknown): boolean {
  if (value === null || value === undefined) {
    return false;
  }

  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed.length > 0 && !trimmed.startsWith('TODO:') && trimmed !== 'TODO';
  }

  if (Array.isArray(value)) {
    return value.some((item) => isPresent(item));
  }

  if (typeof value === 'object') {
    return Object.values(value as Record<string, unknown>).some((entry) => isPresent(entry));
  }

  return Boolean(value);
}

/**
 * Returns the trimmed string when present, or null when absent.
 */
export function presentText(value?: string | null): string | null {
  if (!isPresent(value) || typeof value !== 'string') {
    return null;
  }
  return value.trim();
}

/**
 * Filters a list down to entries that pass isPresent and an optional predicate.
 */
export function presentList<T>(
  items?: readonly T[] | null,
  predicate?: (item: T) => boolean
): T[] {
  if (!Array.isArray(items)) {
    return [];
  }
  return items.filter((item) => isPresent(item) && (predicate ? predicate(item) : true));
}

/**
 * Joins multiple present strings with a separator, omitting absent parts.
 */
export function joinPresent(parts: Array<string | undefined | null>, separator = ' · '): string {
  return parts
    .map((part) => presentText(part))
    .filter((part): part is string => part !== null)
    .join(separator);
}

/**
 * Computes section visibility so sections and navbar links share one source of truth.
 */
export function getSectionVisibility(content: SiteContent): Record<SectionId, boolean> {
  const { site, results, about, projects, moreWork, skills, research, contact } = content;

  const hasHeroResults =
    presentList(results, (item) => isPresent(item.metric) || isPresent(item.label)).length > 0;

  const hasHome =
    isPresent(site.name) || isPresent(site.title) || isPresent(site.heroLine) || hasHeroResults;

  const hasAbout =
    isPresent(about.education) ||
    isPresent(about.intro) ||
    presentList(about.coursework).length > 0 ||
    presentList(about.leadership).length > 0 ||
    isPresent(about.photo);

  const hasProjects =
    presentList(
      projects,
      (project) =>
        isPresent(project.title) || isPresent(project.intro) || isPresent(project.description)
    ).length > 0 ||
    presentList(moreWork, (item) => isPresent(item.title) || isPresent(item.description)).length >
      0;

  const hasSkills =
    presentList(
      skills,
      (group) => isPresent(group.category) && presentList(group.items).length > 0
    ).length > 0;

  const hasResearch =
    presentList(
      research.entries,
      (entry) => isPresent(entry.title) || isPresent(entry.summary)
    ).length > 0 || isPresent(research.interests);

  const hasContact =
    isPresent(contact.email) || isPresent(contact.linkedin) || isPresent(contact.github);

  return {
    home: hasHome,
    about: hasAbout,
    projects: hasProjects,
    skills: hasSkills,
    research: hasResearch,
    contact: hasContact,
  };
}

