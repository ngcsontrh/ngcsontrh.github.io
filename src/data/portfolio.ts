export type ProjectCategory = 'all' | 'ai' | 'model' | 'extension' | 'api' | 'desktop'

export interface ProjectItem {
  id: string
  name: string
  categories: Exclude<ProjectCategory, 'all'>[]
  categoryLabels: string[]
  description: string
  tags: string[]
  sourceLabel?: string
  sourceUrl: string
  primaryAction: {
    label: string
    href: string
  }
}

export interface ExperienceItem {
  id: string
  title: string
  organization: string
  period: string
  summaryLines?: string[]
  highlightsHeading?: string
  highlights?: string[]
}

export const PROFILE = {
  name: 'Son Trinh',
  handle: 'ngcsontrh',
  role: 'Software Engineer',
  siteUrl: 'https://ngcsontrh.github.io',
  headline: "Hi, I'm Son Trinh.",
  intro:
    'Software Engineer focused on building scalable backend systems, desktop applications, and reliable cloud-native solutions. This page highlights my pinned open-source projects alongside a quick snapshot of my background.',
  avatarUrl: 'https://avatars.githubusercontent.com/u/121411992?v=4&s=400',
  email: 'trhsonngc@outlook.com',
  githubUrl: 'https://github.com/ngcsontrh',
  linkedinUrl: 'https://www.linkedin.com/in/ngcsontrh',
  huggingfaceUrl: 'https://huggingface.co/ngcsontrh',
  copyright: '© 2026 Son Trinh',
} as const

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI' },
  { id: 'model', label: 'Model' },
  { id: 'extension', label: 'Extension' },
  { id: 'api', label: 'API' },
  { id: 'desktop', label: 'Desktop' },
]

export const PINNED_PROJECTS: ProjectItem[] = [
  {
    id: 'novel-forge',
    name: 'novel-forge',
    categories: ['ai', 'extension'],
    categoryLabels: ['AI', 'Extension'],
    description:
      'Open-source Chrome extension to scrape, edit, format, optimize EPUB 3 ebooks, and translate Chinese-to-Vietnamese novels via local AI.',
    tags: ['TypeScript', 'Chrome Extension', 'EPUB 3', 'Local AI'],
    sourceUrl: 'https://github.com/ngcsontrh/novel-forge',
    primaryAction: {
      label: 'View Repo',
      href: 'https://github.com/ngcsontrh/novel-forge',
    },
  },
  {
    id: 'novel-forge-engine',
    name: 'novel-forge-engine',
    categories: ['ai', 'api'],
    categoryLabels: ['AI', 'API'],
    description:
      'Extensible companion engine for Novel Forge, providing local AI translation and modular processing services built with .NET NativeAOT.',
    tags: ['C#', '.NET NativeAOT', 'Local AI'],
    sourceUrl: 'https://github.com/ngcsontrh/novel-forge-engine',
    primaryAction: {
      label: 'View Repo',
      href: 'https://github.com/ngcsontrh/novel-forge-engine',
    },
  },
  {
    id: 'auto-clicker',
    name: 'auto-clicker',
    categories: ['desktop'],
    categoryLabels: ['Desktop'],
    description:
      'A Windows auto-clicker with configurable intervals, click options, cursor positioning, repeat modes, and a global hotkey.',
    tags: ['C#', 'Windows', 'Desktop Utility'],
    sourceUrl: 'https://github.com/ngcsontrh/auto-clicker',
    primaryAction: {
      label: 'View Repo',
      href: 'https://github.com/ngcsontrh/auto-clicker',
    },
  },
  {
    id: 'hachimimt-60-qt-onnx',
    name: 'HachimiMT-60-QT-ONNX',
    categories: ['ai', 'model'],
    categoryLabels: ['AI', 'Model'],
    description:
      'ONNX conversion of the HachimiMT-60-QT Chinese-to-Vietnamese translation model, exported for fast local inference with ONNX Runtime.',
    tags: ['ONNX', 'ONNX Runtime', 'Translation', 'Hugging Face'],
    sourceLabel: 'Hugging Face',
    sourceUrl: 'https://huggingface.co/ngcsontrh/HachimiMT-60-QT-ONNX',
    primaryAction: {
      label: 'View Model',
      href: 'https://huggingface.co/ngcsontrh/HachimiMT-60-QT-ONNX',
    },
  },
  {
    id: 'hachimimt-40-qt-onnx',
    name: 'HachimiMT-40-QT-ONNX',
    categories: ['ai', 'model'],
    categoryLabels: ['AI', 'Model'],
    description:
      'ONNX conversion of the HachimiMT-40-QT Chinese-to-Vietnamese translation model, exported for lightweight local CPU inference with ONNX Runtime.',
    tags: ['ONNX', 'ONNX Runtime', 'Translation', 'Hugging Face'],
    sourceLabel: 'Hugging Face',
    sourceUrl: 'https://huggingface.co/ngcsontrh/HachimiMT-40-QT-ONNX',
    primaryAction: {
      label: 'View Model',
      href: 'https://huggingface.co/ngcsontrh/HachimiMT-40-QT-ONNX',
    },
  },
]

export const ABOUT = {
  heading: 'About Me',
  subtitle: 'Backend · Desktop · Cloud-Native',
  bio: 'I focus on writing clear, maintainable software across scalable backend services, native desktop utilities, and pragmatic developer tooling. Outside of work, I build open-source tools and experiment with local AI workflows.',
  coreStack: [
    'C# / ASP.NET',
    'Blazor',
    'WinUI 3',
    'Microsoft Dynamics 365',
    'Microsoft SQL Server',
    'TypeScript',
    'JavaScript',
    'React',
    'Python',
    'Azure',
    'Docker & CI/CD',
  ],
  languages: [
    { name: 'Vietnamese', level: 'Native' },
    { name: 'English', level: 'Working proficiency' },
  ],
} as const

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'avepoint',
    title: 'Software Developer',
    organization: 'AvePoint',
    period: 'Aug 2026 - Present',
    highlights: [
      'Developing and maintaining enterprise solutions on the Microsoft Dynamics 365 platform, building custom ASP.NET backend services and JavaScript extensions.',
      'Migrating data from legacy applications to a modernized application and database while ensuring data accuracy and consistency.',
      'Collaborating with cross-functional teams to align on requirements, design technical solutions, review code, and deliver reliable releases.',
    ],
  },
  {
    id: 'nobisoft',
    title: 'Software Engineer',
    organization: 'Nobisoft',
    period: 'Nov 2025 - Jul 2026',
    highlights: [
      'Engineered multi-tenant backend services, modernized legacy modules, and tuned database queries for higher performance and maintainability.',
      'Built production AI features including AI agents, RAG pipeline components, and Azure cloud-native integrations.',
      'Containerized services and automated CI/CD pipelines alongside Azure infrastructure.',
    ],
  },
  {
    id: 'softdreams',
    title: 'Software Developer',
    organization: 'Softdreams',
    period: 'Jun 2024 - Nov 2025',
    highlights: [
      'Built and maintained .NET enterprise platforms supporting businesses across HRM, E-Social Insurance, and CRM domains.',
      'Automated core business workflows including payment processing, account activation, and compensation calculation logic.',
    ],
  },
  {
    id: 'thuyloi-university',
    title: 'Thuyloi University',
    organization: "Bachelor's degree, Computer Software Engineering",
    period: '2022 - 2026',
    summaryLines: [
      'GPA: 3.67 (Excellent)',
      'Faculty Scholarship: 6 semesters (both semesters of 2022-2023, 2023-2024, and 2025-2026)',
    ],
    highlightsHeading: 'Faculty-level research projects:',
    highlights: [
      'Deep Learning-Powered Automated Attendance System (2025 - Third Prize)',
      'Comprehensive Web Platform for Research Project Management (2025)',
      'Machine Learning Models for Personality Profiling (2024)',
    ],
  },
]
