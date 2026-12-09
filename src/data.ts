export type SkillIconKey =
  | 'java'
  | 'spring'
  | 'database'
  | 'react'
  | 'typescript'
  | 'html'
  | 'css'
  | 'javascript'
  | 'api'
  | 'git';

export interface NavItem {
  id: string;
  label: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface SkillItem {
  name: string;
  category: string;
  icon: SkillIconKey;
  level: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  features: string[];
  stack: string[];
  githubUrl: string;
  liveDemoUrl: string | null; // Update with a deployed URL when available
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  highlights: string;
  isCurrent?: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  summary: string;
}

export interface OrbitChip {
  label: string;
  angleDeg: number;
  ring: 'inner' | 'outer';
}

export const portfolioData = {
  personal: {
    name: 'Premkumar S',
    shortLogo: 'P',
    roleTitle: 'Java & Full Stack Developer',
    greeting: "Hi, I'm Premkumar S",
    availabilityBadge: 'Open to Opportunities',
    location: 'Salem, Tamil Nadu, India',
    currentEducation:
      'Pursuing MCA at KGISL Institute of Information Management (KGISL IIM), Coimbatore',
    careerGoal: 'Java Developer · Full Stack Developer',
    // Contact email used by the Contact section mailto form and Footer
    email: 'premkumarsrinivasan2005@gmail.com',
    // Place your PDF resume inside the /public folder as public/resume.pdf
    resumePath: './resume.pdf',
    resumeFileName: 'Premkumar_S_Resume.pdf',
    linkedinUrl: 'https://www.linkedin.com/in/premkumarsrinivasan2005/',
    githubUrl: 'https://github.com/PREMKUMAR2930',
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'contact', label: 'Contact' },
  ] satisfies NavItem[],

  hero: {
    intro:
      'An MCA student and aspiring Java Full Stack Developer passionate about building modern, secure, and scalable web applications with clean backend architecture and responsive React interfaces.',
    primaryCta: 'View My Projects',
    secondaryCta: 'Contact Me',
    resumeCta: 'Download Resume',
    orbitChips: [
      { label: 'Java', angleDeg: 25, ring: 'outer' },
      { label: 'Spring Boot', angleDeg: 100, ring: 'outer' },
      { label: 'React', angleDeg: 178, ring: 'outer' },
      { label: 'MySQL', angleDeg: 252, ring: 'outer' },
      { label: 'TypeScript', angleDeg: 320, ring: 'outer' },
    ] satisfies OrbitChip[],
    codeSnippet: {
      filename: 'DeveloperProfile.java',
      lines: [
        '@RestController',
        '@RequestMapping("/api/v1/dev")',
        'public class PremkumarController {',
        '  String stack = "Java + Spring + React";',
        '  boolean openToWork = true;',
        '}',
      ],
    },
  },

  about: {
    eyebrow: 'About Me',
    heading: 'Turning real-world challenges into reliable full-stack software',
    paragraphs: [
      'I am Premkumar S, an MCA student at KGISL Institute of Information Management (KGISL IIM), Coimbatore, originally from Salem, Tamil Nadu. My primary focus is Java backend development and modern full-stack engineering using Spring Boot, React.js, TypeScript, and MySQL.',
      'I enjoy designing structured REST APIs, implementing secure authentication workflows with JWT, and pairing them with clean, responsive user interfaces. Collaborating on academic and team software projects, I strive to write maintainable code that solves practical problems.',
    ],
    highlights: [
      'Backend engineering with Java 21, Spring Boot & RESTful APIs',
      'Type-safe frontends with React.js, TypeScript & responsive CSS',
      'Relational database modeling, querying & optimization in MySQL',
      'Open to entry-level Java & Full Stack Developer roles',
    ],
    stats: [
      {
        value: 'MCA',
        label: 'Pursuing',
        detail: 'KGISL IIM, Coimbatore',
      },
      {
        value: '2',
        label: 'Projects',
        detail: 'Full-Stack Applications',
      },
      {
        value: '10',
        label: 'Technologies',
        detail: 'Backend, Frontend & Tools',
      },
    ] satisfies StatItem[],
  },

  skills: {
    eyebrow: 'Technical Skills',
    heading: 'Core stack & engineering toolkit',
    subtitle:
      'Technologies I use to architect backend services, relational databases, and interactive frontend applications.',
    items: [
      {
        name: 'Java',
        category: 'Backend Language',
        icon: 'java',
        level: 'Core Strength',
      },
      {
        name: 'Spring Boot',
        category: 'Backend Framework',
        icon: 'spring',
        level: 'REST & Security',
      },
      {
        name: 'MySQL',
        category: 'Relational Database',
        icon: 'database',
        level: 'Schema & Queries',
      },
      {
        name: 'React.js',
        category: 'Frontend Library',
        icon: 'react',
        level: 'Component UI',
      },
      {
        name: 'TypeScript',
        category: 'Typed JavaScript',
        icon: 'typescript',
        level: 'Type-Safe Code',
      },
      {
        name: 'HTML5',
        category: 'Web Markup',
        icon: 'html',
        level: 'Semantic DOM',
      },
      {
        name: 'CSS3',
        category: 'Styling & Layout',
        icon: 'css',
        level: 'Responsive Design',
      },
      {
        name: 'JavaScript',
        category: 'Web Language',
        icon: 'javascript',
        level: 'ES6+ Logic',
      },
      {
        name: 'REST API',
        category: 'API Architecture',
        icon: 'api',
        level: 'JSON & JWT Auth',
      },
      {
        name: 'Git & GitHub',
        category: 'Version Control',
        icon: 'git',
        level: 'Workflow & Collab',
      },
    ] satisfies SkillItem[],
  },

  projects: {
    eyebrow: 'Featured Projects',
    heading: 'Full-stack applications built from the ground up',
    subtitle:
      'Production-inspired academic and personal applications combining Spring Boot backends, JWT security, MySQL persistence, and React + TypeScript interfaces.',
    items: [
      {
        id: 'smart-resource-optimizer',
        title: 'Smart Resource Optimizer',
        subtitle: 'AI-Assisted Employee Skill Matching & Resource Optimization Platform',
        badge: 'MCA Main Project',
        description:
          'A full-stack workforce allocation platform built for IT companies to match employees to projects based on technical skills, experience, availability, and current workload.',
        features: [
          'Intelligent employee skill matching and project recommendations',
          'Availability tracking and balanced workload optimization',
          'Skill-gap identification and centralized employee management',
          'Secured endpoints using Spring Boot and JWT authentication',
        ],
        stack: [
          'Java 21',
          'Spring Boot',
          'MySQL',
          'React',
          'TypeScript',
          'JWT Authentication',
        ],
        githubUrl:
          'https://github.com/PREMKUMAR2930/AI-Resource-Optimization',
        // Leave null until a live deployment URL is available
        liveDemoUrl: null,
      },
      {
        id: 'college-canteen-system',
        title: 'College Canteen Food Ordering System',
        subtitle: 'Online Campus Dining, Cart & Pay-at-Counter Token Platform',
        badge: 'Full-Stack Web App',
        description:
          'An end-to-end campus food ordering web application enabling students to browse categorized menus, manage their cart, and generate pickup tokens for fast counter checkout.',
        features: [
          'Seamless online food ordering and dynamic cart management',
          'Organized food categories with real-time menu management',
          'Pay-at-counter digital token generation and order tracking',
          'Role-based access control protected by JWT authentication',
        ],
        stack: [
          'Java',
          'Spring Boot',
          'MySQL',
          'React',
          'TypeScript',
          'JWT Authentication',
        ],
        githubUrl: 'https://github.com/PREMKUMAR2930/canteen-food-ordering-system',
        // Leave null until a live deployment URL is available
        liveDemoUrl: null,
      },
    ] satisfies ProjectItem[],
  },

  education: {
    eyebrow: 'Education',
    heading: 'Academic foundation',
    subtitle:
      'Consistent progression in computer science fundamentals, software engineering, and full-stack application development.',
    items: [
      {
        id: 'mca',
        degree: 'Master of Computer Applications (MCA)',
        institution: 'KGISL Institute of Information Management (KGISL IIM)',
        location: 'Coimbatore, Tamil Nadu',
        period: 'Pursuing',
        scoreLabel: 'CGPA',
        scoreValue: '7.3 / 10',
        highlights:
          'Focusing on enterprise Java development, database systems, RESTful architecture, and full-stack project delivery.',
        isCurrent: true,
      },
      {
        id: 'bsc-cs',
        degree: 'B.Sc. Computer Science',
        institution: 'Muthayammal College of Arts and Science',
        location: 'Rasipuram, Tamil Nadu',
        period: '2025',
        scoreLabel: 'CGPA',
        scoreValue: '7.1 / 10',
        highlights:
          'Built core proficiency in programming, data structures, relational databases, and web technologies.',
      },
      {
        id: 'hsc',
        degree: 'Higher Secondary Certificate (HSC)',
        institution: 'Government Higher Secondary School',
        location: 'Murungapatti, Salem, Tamil Nadu',
        period: '2022',
        scoreLabel: 'Percentage',
        scoreValue: '73%',
        highlights:
          'Completed higher secondary education with strong analytical and mathematical foundations.',
      },
    ] satisfies EducationItem[],
  },

  certificates: {
    eyebrow: 'Certifications & Training',
    heading: 'Continuous learning & technical credentials',
    subtitle:
      'Structured coursework and hands-on project training across core programming languages, AI concepts, and application development.',
    items: [
      {
        id: 'infosys-springboard',
        title: 'Programming & AI Fundamentals',
        issuer: 'Infosys Springboard',
        category: 'Certification Coursework',
        summary:
          'Completed foundational modules covering Java, Python, Modern C++, HTML & CSS, and Introduction to Artificial Intelligence.',
      },
      {
        id: 'ascent-prompt-engineering',
        title: 'Prompt Engineering',
        issuer: 'Ascent Techno Soft',
        category: 'Value Added Course',
        summary:
          'Hands-on training in structured prompting patterns, AI-assisted developer workflows, and practical LLM usage.',
      },
      {
        id: 'raj-software-solution',
        title: '.NET Project Training (UG Main & Mini Projects)',
        issuer: 'Raj Software Solution',
        category: 'Project Training · Salem',
        summary:
          'Completed practical application development training covering end-to-end project lifecycle, UI design, and database connectivity.',
      },
    ] satisfies CertificateItem[],
  },

  contact: {
    eyebrow: 'Contact',
    heading: "Let's build something impactful together",
    subtitle:
      'Looking for an entry-level Java Developer or Full Stack Developer? Send a message directly or connect on LinkedIn and GitHub.',
    formNote:
      'Submitting this form opens your default email client pre-filled with your message.',
  },

  footer: {
    tagline:
      'Crafted with React, TypeScript & clean CSS · Based in Salem, Tamil Nadu, India.',
  },
};

