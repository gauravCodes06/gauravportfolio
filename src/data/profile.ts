import type { ProfileData } from '../types/portfolio';

const envEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim() || 'gauravanilmali@gmail.com';
const envGithub = import.meta.env.VITE_GITHUB_USERNAME?.trim() || 'gauravCodes06';
const envLinkedin =
  import.meta.env.VITE_LINKEDIN_URL?.trim() ||
  'https://www.linkedin.com/in/mali-gaurav1606';

/**
 * Editable portfolio profile configuration.
 * Update values here (or via .env.local) without editing UI components.
 */
export const profile: ProfileData = {
  name: 'Gaurav Mali',
  displayName: 'GAURAV MALI',
  brandTitle: 'GAURAV MALI — Developer Portfolio',
  tagline: 'BUILDING IDEAS. ENGINEERING POSSIBILITIES.',
  heroSummary:
    "I'm a technology enthusiast and software developer passionate about building intelligent applications, solving real-world problems, and turning innovative ideas into practical solutions.",
  roles: [
    'Software Developer',
    'AI & Full-Stack Developer',
    'Technology Innovator',
    'Hackathon Achiever',
    'Problem Solver',
  ],
  location: 'Pune, Maharashtra, India',
  // Local portrait saved from LinkedIn profile (replace anytime in public/images/)
  photoUrl: '/images/gaurav-portrait.jpg',
  // Real resume PDF supplied by user and served from public/resume/
  resumeUrl: '/resume/Gaurav-Mali-Resume.pdf',
  resumeAvailable: true,
  email: envEmail,
  emailConfigured: true,
  phone: '9699080943',
  githubUsername: envGithub,
  githubUrl: `https://github.com/${envGithub}`,
  linkedinUrl: envLinkedin,
  aboutParagraphs: [
    'I approach software development with a product mindset—focusing on how real users experience a problem before designing the architecture, data flow, and interface that solve it.',
    'My technical interests span software engineering, artificial intelligence, full-stack web development, Android application development, and thoughtful UI/UX. Whether working solo or collaborating inside hackathon teams, I enjoy moving ideas from early concepts to working prototypes.',
    'Outside of building applications, I actively participate in hackathons and student technology communities—exploring applied AI workflows, modern frontend engineering, and practical systems that create measurable value.',
  ],
  interests: [
    'Software Engineering',
    'Artificial Intelligence & RAG',
    'Full-Stack Development',
    'Android Development',
    'UI/UX Engineering',
    'Real-World Problem Solving',
    'Hackathons & Innovation',
  ],
  journey: [
    {
      period: '2022–2025',
      title: 'Diploma in Computer Science and Engineering',
      description:
        'Completed Diploma in Computer Science and Engineering at R. C. Patel College of Engineering and Polytechnic.',
      status: 'verified',
    },
    {
      period: 'May 2024 – Jul 2024',
      title: 'Android Application Development Intern',
      description:
        'Industrial training / internship in Android Application Development at InnovationsHub Services Pvt. Ltd., Nashik.',
      status: 'verified',
    },
    {
      period: '2025–2028',
      title: 'B.Tech in Computer Science and Engineering',
      description:
        'Pursuing B.Tech in Computer Science and Engineering at JSPM University, Pune while building AI, web, and mobile solutions.',
      status: 'verified',
    },
    {
      period: 'Hackathons & Innovation',
      title: 'Rapid Prototyping & Team Collaboration',
      description:
        'Building practical prototypes across EdTech, FinTech, Agritech, and smart services—and contributing to community events.',
      status: 'reported',
    },
  ],
};
