export type ProjectCategory = 'Full Stack' | 'AI Integration' | 'Android Applications';

export type ProjectPreviewType = 'parksmart' | 'civicconnect' | 'buildconnect' | 'abstract';

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  longDescription: string;
  problemStatement: string;
  objectives: string[];
  category: ProjectCategory;
  categoryLabel: string;
  techStack: string[];
  imageUrl: string;
  previewType: ProjectPreviewType;
  liveUrl: string;
  githubUrl: string;
  availabilityNote?: string;
  featured: boolean;
  year: string;
  role: string;
  highlights: string[];
}

export type SkillCategory =
  | 'Programming Languages'
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'Developer Tools'
  | 'Core Computer Science';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
}

export interface TimelineItem {
  id: string;
  kind: 'Education' | 'Achievement' | 'Certification';
  title: string;
  organization: string;
  period: string;
  highlight: string;
  description: string;
}

export interface ProfileStat {
  label: string;
  value: string;
}

export interface ProfileData {
  name: string;
  monogram: string;
  role: string;
  tagline: string;
  heroGreeting: string;
  heroHeadingLead: string;
  heroHeadingHighlight: string;
  heroHeadingTrail: string;
  heroIntro: string;
  portraitUrl: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  email: string;
  phone: string;
  githubUrl: string;
  linkedinUrl: string;
  stats: ProfileStat[];
  skills: SkillItem[];
  timeline: TimelineItem[];
}
