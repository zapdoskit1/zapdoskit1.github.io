export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'discord';
}

export interface SupportLink {
  label: string;
  description: string;
  href: string;
  icon: 'github-sponsors' | 'kofi';
}

export interface ExperienceItem {
  company: string;
  location: string;
  role: string;
  period: string;
  description: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  honours: string;
}

export const PROFILE = {
  name: 'Vincent Tang',
  handle: '@zapdoskit1',
  bio: 'Hong Kong-based software engineer living primarily in Java, building reliable backend systems.',
  location: 'Hong Kong',
  languages: 'Cantonese (Native), English & Mandarin (Conversational)',
} as const;

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/zapdoskit1',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/vincenttanghk/',
    icon: 'linkedin',
  },
  {
    label: 'Discord',
    href: 'https://discord.com/users/gl_ass',
    icon: 'discord',
  },
];

export const SUPPORT_LINKS: readonly SupportLink[] = [
  {
    label: 'GitHub Sponsors',
    description: 'One-time or monthly · GitHub',
    href: 'https://github.com/sponsors/zapdoskit1',
    icon: 'github-sponsors',
  },
  {
    label: 'Ko-fi',
    description: 'Quick tip · No login needed',
    href: 'https://ko-fi.com/zapdoskit1',
    icon: 'kofi',
  },
];

export interface TechStackGroup {
  title: string;
  items: readonly string[];
  accent: 'sky' | 'emerald';
}

export const TECH_STACK_GROUPS: readonly TechStackGroup[] = [
  {
    title: 'Core Backend',
    items: ['Java', 'Spring Boot', 'Tomcat / TomEE'],
    accent: 'sky',
  },
  {
    title: 'Data & Messaging',
    items: ['Oracle DB', 'MySQL', 'ActiveMQ', 'RabbitMQ'],
    accent: 'emerald',
  },
];

export const SITE_CREDIT =
  'Built this site with Antigravity & Gemini 4 Hydrogen';

export const EXPERIENCES: readonly ExperienceItem[] = [
  {
    company: 'Octopus',
    location: 'Hong Kong',
    role: 'Senior System Engineer',
    period: 'Jan 2023 – Present',
    description:
      'Working within an international team on core systems supporting card-based and account-based transport systems for Auckland and the Netherlands.',
  },
  {
    company: 'HKTVmall',
    location: 'Hong Kong',
    role: 'Programmer',
    period: 'Dec 2018 – Jun 2022',
    description:
      "Contributed to internal systems for one of Hong Kong's major online shopping platforms.",
  },
];

export const EDUCATION: readonly EducationItem[] = [
  {
    institution: 'Hong Kong Metropolitan University (HKMU, formerly OUHK)',
    degree: 'Bachelor of Computing in Internet Technology',
    honours: 'First Class Honours',
  },
];
