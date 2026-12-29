import type { TimelineEntry } from '../types/portfolio';

/**
 * Verified education & experience timeline synced with resume.
 */
export const timelineEntries: TimelineEntry[] = [
  {
    id: 'edu-previous-2022-2025',
    type: 'education',
    period: '2022 – May 2025',
    title: 'Diploma in Computer Science and Engineering (MSBTE)',
    organization: 'R. C. Patel College of Engineering and Polytechnic',
    location: 'Shirpur, Maharashtra',
    summary:
      'Completed Diploma in Computer Science and Engineering (MSBTE), building core foundations in programming, databases, and software development.',
    verificationStatus: 'verified',
  },
  {
    id: 'edu-jspm-2025-2028',
    type: 'education',
    period: '2025 – May 2028',
    title: 'B.Tech in Computer Science and Engineering',
    organization: 'JSPM University, Pune',
    location: 'Pune, Maharashtra',
    summary:
      'Pursuing B.Tech in Computer Science and Engineering while building practical AI, full-stack, and Android applications and participating in technical hackathons.',
    verificationStatus: 'verified',
  },
  {
    id: 'exp-innovationshub',
    type: 'experience',
    period: 'May 2024 – Jul 2024',
    title: 'Android Application Development Intern (Industrial Training)',
    organization: 'InnovationsHub Services Pvt. Ltd.',
    location: 'Nashik, Maharashtra',
    summary:
      'Onsite industrial training and internship in Android Application Development, working on real-time company projects across Java, Android Studio, XML, and Firebase.',
    verificationStatus: 'verified',
  },
];
