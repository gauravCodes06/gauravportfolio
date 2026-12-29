export type VerificationStatus =
  | 'verified'
  | 'reported'
  | 'subject_to_verification'
  | 'placeholder';

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  configured: boolean;
  note?: string;
}

export interface ProfileData {
  name: string;
  displayName: string;
  brandTitle: string;
  tagline: string;
  heroSummary: string;
  roles: string[];
  location: string;
  photoUrl: string | null;
  resumeUrl: string;
  resumeAvailable: boolean;
  email: string;
  emailConfigured: boolean;
  phone?: string;
  githubUsername: string;
  githubUrl: string;
  linkedinUrl: string;
  aboutParagraphs: string[];
  interests: string[];
  journey: {
    period: string;
    title: string;
    description: string;
    status?: VerificationStatus;
  }[];
}

export interface SkillItem {
  name: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName: 'code' | 'layout' | 'database' | 'brain' | 'wrench';
  skills: SkillItem[];
}

export type ProjectStatus = 'Prototype' | 'Concept' | 'In Development' | 'Completed';

export interface ArchitectureLayer {
  label: string;
  items: string[];
}

export interface ProjectData {
  slug: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  status: ProjectStatus;
  statusNote?: string;
  achievement?: string;
  achievementStatus?: VerificationStatus;
  verificationNote?: string;
  technologies: string[];
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  features: string[];
  modules?: {
    name: string;
    description: string;
    highlights: string[];
  }[];
  architectureLayers: ArchitectureLayer[];
  developmentProcess: string[];
  myContribution: string;
  challengesAndLearning: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  imageUrl?: string;
  screenshots?: {
    src: string;
    caption: string;
  }[];
  featured: boolean;
  accentLabel: string;
}

export interface AchievementData {
  id: string;
  title: string;
  event: string;
  roleOrPlacement: string;
  prize?: string;
  organization: string;
  year?: string;
  dateLabel?: string;
  team?: string;
  teamMembers?: string[];
  description: string;
  fullPostText?: string;
  details: string[];
  verificationStatus: VerificationStatus;
  verificationNote?: string;
  certificateUrl?: string;
  photoUrl?: string;
  photos?: string[];
  linkedinPostUrl?: string;
  relatedProjectSlug?: string;
}

export interface TimelineEntry {
  id: string;
  type: 'education' | 'experience';
  period: string;
  title: string;
  organization: string;
  location?: string;
  summary: string;
  editableFields?: string[];
  verificationStatus: VerificationStatus;
}

export interface CertificationData {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  verificationStatus: VerificationStatus;
  note?: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics?: string[];
}

export interface GitHubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: {
    title: string;
    type: string;
    route?: string;
  }[];
  suggestedFollowUps?: string[];
  mode?: 'llm' | 'retrieval-fallback';
  error?: boolean;
  timestamp: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // honeypot
}
