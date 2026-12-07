export type ProjectCategory =
  | 'All'
  | 'Productivity & SaaS'
  | 'Web3 & Marketplace'
  | 'Mobile & Delivery';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  client: string;
  year: string;
  category: Exclude<ProjectCategory, 'All'>;
  tags: string[];
  accent: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  metrics: ProjectMetric[];
  mockupType: 'architecture' | 'editorial' | 'system' | 'analytics' | 'ai' | 'commerce';
}

export interface CapabilityGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  items: {
    name: string;
    note: string;
    level: number;
  }[];
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  id: string;
  year: string;
  degree: string;
  institution: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  tagline: string;
  description: string;
  outputs: string[];
  accent: string;
}

export const PROFILE = {
  name: 'Kamyab Ali Momin',
  shortName: 'KamyabAli Momin',
  initials: 'KM',
  role: 'UI/UX Designer',
  availability: 'Available for Projects & Services',
  location: 'Gujarat, India · India & International Markets',
  email: 'mominkamyabali786@gmail.com',
  phone: '+91 91065 07362',
  whatsapp: 'https://wa.me/9106507362',
  headlinePrefix: 'Research. Design.',
  headlineHighlight: 'Improve.',
  subheadline:
    'I help businesses turn complex ideas into simple and engaging digital experiences. By combining user insights, strategic thinking, and scalable design systems, I create products that are intuitive, impactful, and ready for growth.',
  stats: [
    { label: 'Projects Delivered', value: '80+' },
    { label: 'Years Experience', value: '3+' },
    { label: 'Collaboration', value: 'Strong' },
    { label: 'Markets Served', value: 'Global' },
  ],
  industries: [
    'Real Estate',
    'E-commerce',
    'Recruitment',
    'Admin Panels',
    'CRM Systems',
    'Finance',
    'AI-powered Applications',
    'Business Solutions',
  ],
};

export const PILLARS = [
  {
    index: '001',
    title: 'User-Centered Design',
    description:
      'Designing intuitive experiences that balance user needs, usability, and business objectives.',
    accent: '#d6a878',
  },
  {
    index: '002',
    title: 'Industry Experience',
    description:
      'Designed digital products across Real Estate, E-commerce, Recruitment, Admin Panels, CRM Systems, Finance, AI-powered Applications, and Business Solutions for clients in India and International markets.',
    accent: '#dafa9c',
  },
  {
    index: '003',
    title: 'Design Thinking',
    description:
      'Transforming complex requirements into simple, scalable, and user-friendly digital solutions.',
    accent: '#9fb6d6',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'meetsync-planner',
    index: '001',
    title: 'MeetSync Planner — Smart Meeting & Task Scheduling App',
    client: 'Productivity Product',
    year: 'Selected Work',
    category: 'Productivity & SaaS',
    tags: ['UI/UX Design', 'Scheduling', 'Productivity', 'Mobile & Web'],
    accent: '#d6a878',
    summary:
      'MeetSync Planner is a modern scheduling and productivity application designed to help individuals and teams organize meetings, manage daily tasks, and track upcoming events through a clean, intuitive interface.',
    challenge:
      'Individuals and teams often struggle with fragmented calendars and cluttered task tools that increase planning complexity.',
    solution:
      'Focused on reducing planning complexity while improving daily productivity with a visually engaging, structured, and user-friendly interface.',
    deliverables: ['User Research', 'Information Architecture', 'UI/UX Design', 'Interactive Prototype'],
    metrics: [
      { label: 'Focus', value: 'Scheduling' },
      { label: 'Experience', value: 'Clean UI' },
      { label: 'Platform', value: 'Web & App' },
    ],
    mockupType: 'architecture',
  },
  {
    id: 'nefty-marketplace',
    index: '002',
    title: 'Nefty Marketplace',
    client: 'Digital Collectibles',
    year: 'Selected Work',
    category: 'Web3 & Marketplace',
    tags: ['Marketplace UI', 'Digital Collectibles', 'Design System'],
    accent: '#dafa9c',
    summary: 'Discover, collect, and trade premium digital collectibles securely.',
    challenge:
      'Digital collectible marketplaces can feel overwhelming for newcomers trying to browse, verify, and trade assets securely.',
    solution:
      'Crafted a clean, trust-first marketplace interface with clear hierarchy, streamlined discovery, and secure trading flows.',
    deliverables: ['Experience Design', 'Marketplace UI', 'Component Library', 'Developer Handoff'],
    metrics: [
      { label: 'Focus', value: 'Collectibles' },
      { label: 'Core Flow', value: 'Trade' },
      { label: 'Trust', value: 'Secure UX' },
    ],
    mockupType: 'system',
  },
  {
    id: 'foodio-delivery',
    index: '003',
    title: 'Foodio Delivery',
    client: 'Food & Delivery',
    year: 'Selected Work',
    category: 'Mobile & Delivery',
    tags: ['Mobile-First UX', 'Food Ordering', 'Personalization'],
    accent: '#ff7a45',
    summary: 'Fast, seamless, and personalized food ordering experience.',
    challenge:
      'Users want to discover meals and complete food orders quickly without friction or confusing checkout steps.',
    solution:
      'Designed a mobile-first ordering journey centered on speed, personalization, and effortless cart-to-delivery flow.',
    deliverables: ['User Journeys', 'Mobile UI Design', 'Prototyping', 'Usability Testing'],
    metrics: [
      { label: 'Flow', value: 'Fast Order' },
      { label: 'Experience', value: 'Mobile-First' },
      { label: 'Focus', value: 'Seamless' },
    ],
    mockupType: 'commerce',
  },
  {
    id: 'taskflow-workspace',
    index: '004',
    title: 'TaskFlow Workspace',
    client: 'Team Productivity',
    year: 'Selected Work',
    category: 'Productivity & SaaS',
    tags: ['SaaS Workspace', 'Task Management', 'Design Systems'],
    accent: '#5cd6ff',
    summary: 'Organize projects, manage tasks, and boost team productivity efficiently.',
    challenge:
      'Growing teams need a unified workspace to track projects and tasks without drowning in dense, complex admin screens.',
    solution:
      'Built a scalable workspace interface with clear visual hierarchy, frictionless task tracking, and reusable system components.',
    deliverables: ['Product Strategy', 'Workspace UI', 'Design System', 'Developer Handoff'],
    metrics: [
      { label: 'Focus', value: 'Team Flow' },
      { label: 'System', value: 'Scalable' },
      { label: 'Platform', value: 'SaaS Web' },
    ],
    mockupType: 'analytics',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'User Research',
    tagline: 'Research & Discovery',
    description:
      'Identifying user needs, behaviors, and pain points to build products that solve real problems.',
    outputs: ['User Needs', 'Behavior Insights', 'Pain Point Mapping'],
    accent: '#d6a878',
  },
  {
    step: '02',
    title: 'Experience Design',
    tagline: 'Journeys & Architecture',
    description:
      'Creating seamless user journeys and information architecture that simplify complex workflows.',
    outputs: ['User Journeys', 'Information Architecture', 'Wireframing'],
    accent: '#dafa9c',
  },
  {
    step: '03',
    title: 'Interface Design',
    tagline: 'Scalable Visual Systems',
    description:
      'Designing modern, scalable interfaces with clear visual hierarchy, accessibility, and consistent user experiences.',
    outputs: ['Visual Hierarchy', 'Accessibility', 'Design Systems'],
    accent: '#9fb6d6',
  },
  {
    step: '04',
    title: 'Testing & Feedback',
    tagline: 'Validate & Iterate',
    description:
      'Validating designs through usability testing and continuous iteration to deliver intuitive, high-quality user experiences.',
    outputs: ['Usability Testing', 'Interactive Prototypes', 'Continuous Iteration'],
    accent: '#ff7a45',
  },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: 'insight-to-impact',
    title: 'From Insight to Impact',
    subtitle:
      'Transforming user insights into intuitive digital experiences that balance business goals and user needs.',
    accent: '#d6a878',
    items: [
      {
        name: 'Product Strategy',
        note: 'Aligning user needs with business objectives to define impactful product directions.',
        level: 95,
      },
      {
        name: 'Mobile Experiences',
        note: 'Designing mobile-first experiences that feel intuitive, engaging, and effortless.',
        level: 94,
      },
      {
        name: 'Data Visualization',
        note: 'Turning complex datasets into clear and actionable decision-making tools.',
        level: 90,
      },
    ],
  },
  {
    id: 'systems-and-craft',
    title: 'Systems & Prototyping',
    subtitle: 'Building scalable component ecosystems and validating ideas through realistic interactions.',
    accent: '#dafa9c',
    items: [
      {
        name: 'User Journeys',
        note: 'Crafting frictionless experiences that help users achieve goals efficiently.',
        level: 96,
      },
      {
        name: 'Design Systems',
        note: 'Building scalable component ecosystems for consistency across products.',
        level: 95,
      },
      {
        name: 'Product Prototyping',
        note: 'Testing and validating ideas through realistic interactive experiences.',
        level: 93,
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-kombee',
    index: '01',
    role: 'Mid-Level UI/UX Designer',
    company: 'Kombee Technologies (I) Pvt. Ltd.',
    location: 'India & International Markets',
    period: 'Jul 2024 – Present',
    type: 'Full-Time',
    summary:
      'Leading UI/UX design across web and mobile products, building scalable design systems, and collaborating closely with developers and clients.',
    highlights: [
      'UI/UX Design for Web & Mobile',
      'Wireframing & Prototyping',
      'Design Systems',
      'Developer Handoff',
      'Client Collaboration',
    ],
    stack: ['Web & Mobile UI', 'Wireframing', 'Prototyping', 'Design Systems', 'Developer Handoff'],
  },
  {
    id: 'exp-letmegrab',
    index: '02',
    role: 'UI/UX Designer',
    company: 'Letmegrab e-Platform Pvt. Ltd.',
    location: 'India',
    period: 'Jun 2023 – Jul 2024',
    type: 'Full-Time',
    summary:
      'Designed e-commerce and digital platform experiences focused on usability, clear visual hierarchy, and smooth user journeys.',
    highlights: [
      'Crafted end-to-end e-platform web and mobile interfaces.',
      'Partnered with product and engineering teams to ship user-centered flows.',
    ],
    stack: ['UI/UX Design', 'E-commerce', 'User Journeys', 'Prototyping'],
  },
  {
    id: 'exp-qalbit',
    index: '03',
    role: 'Junior Designer',
    company: 'QalbIT Infotech Pvt. Ltd.',
    location: 'India',
    period: 'Dec 2022 – Jun 2023',
    type: 'Full-Time',
    summary:
      'Started professional product design journey crafting web interfaces, wireframes, and visual assets for client solutions.',
    highlights: [
      'Designed responsive web interfaces and user flows for business applications.',
      'Collaborated with senior designers and developers on handoff and QA.',
    ],
    stack: ['UI Design', 'Wireframing', 'Web Interfaces', 'Collaboration'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'edu-uiux',
    year: '2022',
    degree: 'UI/UX Designer',
    institution: 'SoftWebPOS, Sagrampura, Surat, Gujarat',
  },
  {
    id: 'edu-ssc',
    year: '2016',
    degree: 'SSC',
    institution: 'S.S.C. from Gujarat State Education Board, Gandhinagar',
  },
];
