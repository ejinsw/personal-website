// ============================================================
//  SITE CONTENT — edit this file to update your website
//  All sections are clearly labeled below
// ============================================================

export const content = {
  // ── Personal Info ──────────────────────────────────────────
  name: 'Elijah Won',
  initials: 'EW',
  title: 'Software Engineer & CS @ UCLA',
  tagline: 'I build fast, reliable software — from real-time systems to interactive 3D.',

  // Terminal lines that cycle in the hero typing animation
  terminalLines: [
    '> const role = "software engineer"',
    '> const stack = ["Next.js", "TypeScript", "Three.js", "AWS"]',
    '> git push origin main  // shipped',
    '> while (true) { learn(); build(); ship(); }',
  ],

  // ── About ──────────────────────────────────────────────────
  about: {
    bio: `CS student at UCLA with a focus on full-stack engineering, real-time systems, and graphics.
I've shipped a mobile app with 500+ downloads, built cloud-deployed platforms on AWS,
and written everything from WebSocket servers to WebGL shaders.
I care about writing clean, performant code and building things people actually use.`,
    location: 'Los Angeles, CA',
    email: 'ejinsw@gmail.com',
    availableForWork: true,
    facts: [
      { label: 'Education',   value: 'UCLA \'27' },
      { label: 'Commits',     value: '2k+' },
      { label: 'App downloads', value: '500+' },
    ],
  },

  // ── Skills ─────────────────────────────────────────────────
  skills: [
    { name: 'TypeScript / JavaScript', level: 92 },
    { name: 'React.js / Next.js',       level: 90 },
    { name: 'Node.js / Express.js',     level: 86 },
    { name: 'Three.js / WebGL',         level: 84 },
    { name: 'AWS / Supabase / Firebase', level: 78 },
    { name: 'C / C++ / C#',             level: 74 },
  ],

  tools: [
    'Git', 'Docker', 'Supabase', 'Firebase', 'AWS', 'Terraform',
    'Vercel', 'Postgres', 'SvelteKit', 'Unity', 'CI/CD', 'Prismic CMS',
  ],

  // ── Experience ─────────────────────────────────────────────
  experience: [
    {
      role: 'Software Development Engineer Intern',
      company: 'Amazon',
      location: 'Seattle, WA',
      period: 'Summer 2026',
      incoming: true,
      bullets: [
        'Incoming SDE Intern.',
      ],
      tech: [],
    },
    {
      role: 'Officer (Project Manager & Lead Developer)',
      company: 'ACM Cloud',
      location: 'Los Angeles, CA',
      period: 'Jan 2025 – Present',
      bullets: [
        'Architected and shipped a full-stack tutoring platform for an LA school district — JWT auth, WebSocket-backed session queuing, real-time chatrooms, Zoom OAuth integration, and a role-based admin console, deployed on AWS via Terraform.',
        'Led a 4-person dev team as both PM and lead engineer: defined sprint milestones, reviewed PRs, and unblocked teammates on backend and infra tasks.',
        'Ran 5+ workshops teaching Next.js, Express.js, and Terraform to UCLA students — wrote slide decks, live-coded examples, and mentored on production deployment practices.',
      ],
      tech: ['Next.js', 'Express.js', 'AWS', 'Terraform', 'TypeScript'],
    },
    {
      role: 'Contract Software Engineer',
      company: 'Elite Sedation',
      location: 'Laguna Niguel, CA',
      period: 'June 2025 – Aug 2025',
      bullets: [
        'Delivered 4 analytics pages (Outstanding Balance, Monthly, Collections, YTD Provider Production) against a Supabase + Firestore backend, enabling real-time financial reporting for 5+ providers.',
        'Designed and implemented an Outstanding Balance Report with a compound Recharts chart breaking down YTD balances by provider, office, and patient — wired to live Firestore queries with server-side aggregation.',
      ],
      tech: ['Next.js', 'Supabase', 'Firestore', 'Recharts', 'TypeScript'],
    },
    {
      role: 'Volunteer Web Developer',
      company: 'J.O.Y. Counseling and Training Center',
      location: 'Killeen, TX',
      period: 'Aug 2025 – Sept 2025',
      bullets: [
        'Built a fully CMS-driven marketing site (home, about, contact) in SvelteKit with 10+ custom Prismic slices, allowing non-technical staff to update all copy and images without touching code.',
        'Integrated a contact form with server-side validation and Nodemailer email forwarding, including custom HTML email templates.',
      ],
      tech: ['SvelteKit', 'Prismic CMS', 'Nodemailer'],
    },
  ],

  // ── Projects ───────────────────────────────────────────────
  projects: [
    {
      title: 'GTO Poker Odds Calculator',
      description:
        'Mobile poker trainer shipped to Google Play with 500+ downloads. Implements 15+ hand-analysis algorithms — bluff frequency, straight/flush draw equity, and hand-strength scoring — feeding a procedural puzzle engine that generates unique board states.',
      tech: ['Unity', 'C#', 'Google Play'],
      github: 'https://github.com/ejinsw/PokerApp-V2',
      live: 'https://play.google.com/store/apps/details?id=com.PotOddsPro.PotOddsProPokerTrainer&hl=en_US',
      featured: true,
    },
    {
      title: '3D Boids Simulation',
      description:
        'Real-time flocking simulator in the browser using Three.js and custom WebGL. Implements the Boids algorithm with spatial-hash neighbor lookup, collision detection, and obstacle avoidance — sustaining 60 FPS at 1,000+ agents.',
      tech: ['Three.js', 'JavaScript', 'WebGL', 'Vite'],
      github: 'https://github.com/ejinsw/boids-project',
      live: 'https://boids-project.vercel.app/',
      featured: true,
    },
    {
      title: 'ACM Tutoring Platform',
      description:
        'Full-stack tutoring platform for LA Unified School District. WebSocket session queuing, real-time chatrooms, Zoom OAuth, and a role-based admin console — all deployed on AWS ECS via Terraform with a CI/CD pipeline.',
      tech: ['Next.js', 'Express.js', 'WebSockets', 'AWS', 'Terraform'],
      github: '',
      live: 'https://acm-cloud-lausd.vercel.app/',
      featured: true,
    },
    {
      title: 'J.O.Y. Counseling Website',
      description:
        'CMS-driven marketing site in SvelteKit with 10+ custom Prismic slices. Non-technical staff manage all content without touching code. Contact form routes submissions via Nodemailer with custom HTML templates.',
      tech: ['SvelteKit', 'Prismic CMS', 'Nodemailer'],
      github: '',
      live: 'https://joy-counseling.vercel.app/',
      featured: false,
    },
  ],

  // ── Social / Links ─────────────────────────────────────────
  social: {
    github:   'https://github.com/ejinsw',
    linkedin: 'https://linkedin.com/in/ejinsw',
    resume:   '/resume.pdf',
  },
}

export type Project    = (typeof content.projects)[number]
export type Skill      = (typeof content.skills)[number]
export type Experience = (typeof content.experience)[number] & { incoming?: boolean }
