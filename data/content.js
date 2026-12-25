/**
 * Site content — verified information only (sourced from the 2026 CV).
 * Do NOT add fabricated descriptions, URLs, or metrics.
 *
 * Fields marked TODO are waiting on Manraj and simply don't render while empty.
 *
 * Each project gets its own full-width band on the homepage, unless `hidden` is true.
 * With a `url`, the whole band links to the project. Without one, it is plain text.
 * `color` is the band's colour: blue, green, pink, red, yellow or black.
 * `shortTitle` is an optional shorter name for the large lettering.
 */

export const projects = [
  {
    title: 'Indiana Marketplace',
    color: 'blue',
    description:
      'B2B industrial marketplace with an interactive 3D exhibition hall. I lead the frontend, backend, database and deployments.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'React Three Fiber'],
    year: '2025',
    url: 'https://indianamarketplace.com/',
    github: '',
    result: '', // TODO: one concrete outcome (users, listings, speed-up…)
    category: 'professional',
  },
  {
    title: 'Solsn Dashboard',
    color: 'yellow',
    description:
      'Business management product from Solsn Technologies. Leads, quotes, GST invoices, projects and a client portal in one place.',
    stack: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Tailwind CSS'],
    year: '2026',
    url: null, // TODO: add the public address once the product is online
    github: '',
    result: '',
    category: 'personal',
  },
  {
    title: 'Equiflex',
    color: 'green',
    description:
      'Responsive frontend for a finance management platform, built through Solsn Technologies.',
    stack: ['Next.js', 'REST APIs'],
    year: '', // TODO: year shipped
    url: 'https://www.equiflex.in/',
    github: '',
    result: '',
    category: 'client',
  },
  {
    title: 'MarkMe',
    color: 'pink',
    description:
      'Markdown editor with live side-by-side preview and offline auto-save. Designed, built and shipped solo.',
    stack: ['React', 'Next.js', 'Tailwind CSS', 'DOMPurify', 'Cloudflare Pages'],
    year: '2026',
    url: 'https://markme-5uj.pages.dev/',
    github: '',
    result: '',
    category: 'personal',
  },
  {
    title: 'Solsn Technologies',
    shortTitle: 'Solsn',
    color: 'red',
    description:
      'Website for my design and development agency.',
    stack: ['Next.js', 'Tailwind CSS', 'Motion', 'Cloudinary'],
    year: '', // TODO: year launched
    url: 'https://solsn.com/',
    github: '',
    result: '',
    category: 'professional',
  },
  {
    title: 'Lean Build',
    hidden: true, // TODO: remove this line once it has a link or more detail
    color: 'black',
    description: 'Personal project exploring product development workflows and lean engineering.',
    stack: [],
    year: '', // TODO: year
    url: null, // TODO: repo or write-up link
    github: '',
    result: '',
    category: 'personal',
  },
];

export const experience = [
  {
    role: 'Technical Lead',
    org: 'Indiana Marketplace',
    period: '2025 – 2026',
    note: 'Led architecture, code review, CI/CD and production releases.',
  },
  {
    role: 'Founder & Full Stack Developer',
    org: 'Solsn Technologies',
    period: '2023 – present',
    note: 'Agency delivering web apps, e-commerce, branding and automation for clients.',
  },
  {
    role: 'YouTube Creator',
    org: 'DevUnfold',
    period: '2026 – present',
    note: 'Making visual explainers that break down software and architecture step by step.',
  },
];

export const skills = [
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Express',
  'Laravel',
  'PHP',
  'MongoDB',
  'PostgreSQL',
  'MySQL',
  'Docker',
  'CI/CD',
];

export const personalIdentity = {
  name: 'Manraj Chauhan',
  domain: 'manrajchauhan.com',
  role: 'Full Stack Developer & YouTube Creator',
  location: 'Navi Mumbai, India',
  // Makes the hero button say "Available for new projects" when true.
  availableForWork: true,
};

export const creatorChannel = {
  name: 'DevUnfold',
  description: 'Visual explainers on system design, design systems and tech updates.',
  url: 'https://www.youtube.com/@DevUnfold',
};

export const contact = {
  email: 'manrajchauhan2023@gmail.com',
  github: 'https://github.com/manrajchauhan',
  linkedin: 'https://www.linkedin.com/in/mrmanrajchauhan/',
};

export const cvPath = '/Manraj_Chauhan_Resume2026.pdf';
