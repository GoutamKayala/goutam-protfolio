import { z } from 'zod';
import type { ProfileData, ProjectCategory, ProjectItem } from '../../shared/types.ts';

export function isSafeUrl(raw: string, allowRelative = false): boolean {
  const value = raw.trim();
  if (!value) return true;
  if (
    allowRelative &&
    (value.startsWith('/src/assets/') ||
      value.startsWith('/assets/') ||
      value.startsWith('/uploads/') ||
      value.startsWith('/resume/'))
  ) {
    return !value.includes('..');
  }
  try {
    const parsed = new URL(value);
    return (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:'
    );
  } catch {
    return false;
  }
}

export function sanitizePlainText(input: string): string {
  return input.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
}

export const safeExternalUrlSchema = z
  .string()
  .trim()
  .max(500)
  .refine((val) => val === '' || isSafeUrl(val, false), {
    message: 'Enter a valid http:// or https:// URL',
  });

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(100),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  subject: z.string().trim().min(3, 'Please enter a short subject').max(140),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(3000),
  website: z.string().max(200).optional().default(''),
});

export const projectCategoryEnum = z.enum([
  'Full Stack',
  'AI Integration',
  'Android Applications',
]);

export type FilterOption = 'All Projects' | ProjectCategory;

export function filterProjects(projects: ProjectItem[], filter: FilterOption): ProjectItem[] {
  const sorted = [...projects].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return Number(b.year) - Number(a.year);
  });
  if (filter === 'All Projects') return sorted;
  return sorted.filter((project) => project.category === filter);
}

export function formatFactualSummary(profile: ProfileData, projects: ProjectItem[]): string {
  const lines: string[] = [
    profile.name.toUpperCase(),
    profile.role,
    `Email: ${profile.email} | Phone: ${profile.phone}`,
    `GitHub: ${profile.githubUrl} | LinkedIn: ${profile.linkedinUrl}`,
    '',
    'EDUCATION & ACHIEVEMENTS',
    '----------------------------------------------------------------',
  ];

  for (const item of profile.timeline) {
    lines.push(`${item.title} — ${item.organization} (${item.period})`);
    if (item.highlight) lines.push(`  ${item.highlight}`);
    if (item.description) lines.push(`  ${item.description}`);
    lines.push('');
  }

  lines.push('TECHNICAL SKILLS');
  lines.push('----------------------------------------------------------------');
  const grouped = new Map<string, string[]>();
  for (const skill of profile.skills) {
    const existing = grouped.get(skill.category) ?? [];
    existing.push(skill.name);
    grouped.set(skill.category, existing);
  }
  for (const [category, names] of grouped.entries()) {
    lines.push(`${category}: ${names.join(', ')}`);
  }

  lines.push('');
  lines.push('FEATURED PROJECTS');
  lines.push('----------------------------------------------------------------');
  for (const project of projects) {
    lines.push(`${project.title}`);
    lines.push(`  Category: ${project.categoryLabel}`);
    if (project.techStack.length > 0) {
      lines.push(`  Stack: ${project.techStack.join(', ')}`);
    }
    lines.push(`  ${project.description}`);
    if (project.liveUrl) lines.push(`  Live Demo: ${project.liveUrl}`);
    if (project.githubUrl) lines.push(`  GitHub: ${project.githubUrl}`);
    if (project.availabilityNote) lines.push(`  Note: ${project.availabilityNote}`);
    lines.push('');
  }

  return lines.join('\n');
}
