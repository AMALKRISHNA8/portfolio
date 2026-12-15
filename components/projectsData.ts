export type ProjectCategory = 'fullstack' | 'security' | 'tools' | 'web';

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
  iconClass: string;
  badge: string;
  badgeClass: string;
  category: ProjectCategory;
  tags: string[];
  github?: string;
  githubLabel?: string;
  live?: string;
  featured: boolean;
  status: string;
  highlights: string[];
}

/**
 * Every entry below was checked against the real repository source.
 * No live demo link is added unless the project is actually reachable.
 */
const projects: Project[] = [
  {
    id: 'spendwise',
    title: 'SpendWise — Personal Finance App',
    description:
      'Full-stack finance tracker. A React and TypeScript front end reads a FastAPI and SQLite back end. Every balance, chart and report is computed from stored records.',
    longDescription:
      'SpendWise is a full-stack personal finance application. The front end uses React 19, TypeScript, Vite, Tailwind CSS and Recharts. The back end uses Python, FastAPI, Pydantic and SQLAlchemy with a SQLite database. Transactions, monthly category budgets and reports live in the database, so the dashboard is not built on mock data. The API has endpoints for transactions, income, expenses, budgets, dashboard summary and date-range reports, plus a Pytest suite that tests them through HTTPX TestClient.',
    icon: 'fas fa-wallet',
    iconClass: 'emerald-icon',
    badge: 'Full-Stack',
    badgeClass: 'badge-web',
    category: 'fullstack',
    tags: ['React', 'TypeScript', 'FastAPI', 'SQLAlchemy', 'SQLite', 'Recharts'],
    github: 'https://github.com/AMALKRISHNA8/spend-wise-',
    featured: true,
    status: 'Working application',
    highlights: [
      'Transaction create, edit, delete, search, filter and sort',
      'Monthly category budgets with 80% warnings and over-100% alerts',
      'Dashboard totals and charts computed from SQLite records',
      'Pytest API tests through FastAPI TestClient',
    ],
  },
  {
    id: 'secureops',
    title: 'SecureOps — Security Event Platform',
    description:
      'Security monitoring platform. Events arrive through a FastAPI API, a rule engine scores them, and alerts move from open to resolved on a React dashboard.',
    longDescription:
      'SecureOps collects security events, analyses them with a rule-based detection engine and raises alerts. The back end uses Python, FastAPI, SQLAlchemy, Pydantic and JWT authentication with bcrypt password hashing and analyst and admin roles. The front end uses React 18, TypeScript, Vite, Tailwind CSS and Recharts. Five detection rules cover multiple failed logins, suspicious port activity, privilege escalation, suspicious authentication and malware indicators, with LOW to CRITICAL severity. The repository ships Docker and Docker Compose files, API docs and a Pytest suite. The README states the project is under active development.',
    icon: 'fas fa-shield-halved',
    iconClass: '',
    badge: 'Security Platform',
    badgeClass: 'badge-network',
    category: 'security',
    tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLAlchemy', 'Docker'],
    github: 'https://github.com/AMALKRISHNA8/Secureops-project',
    featured: true,
    status: 'Active development',
    highlights: [
      'Five modular detection rules with LOW to CRITICAL severity',
      'Alert workflow: open, investigating, resolved',
      'JWT sign-in with analyst and admin roles',
      'Docker Compose setup and Pytest suite',
    ],
  },
  {
    id: 'network-assessment',
    title: 'Network Security Assessment Platform',
    description:
      'Python assessment tool with a Next.js results dashboard. Scans ports, identifies services and versions, checks findings and writes a report.',
    longDescription:
      'This project pairs a Python assessment engine with a Next.js and TypeScript dashboard. The Python side separates the work into modules for scanning, service detection, version detection, vulnerability checking, assessment, evidence capture and report generation. It also exposes the engine through a small API, and the repository includes a sample generated security assessment report. Port scanning and service detection are limited to hosts you own or have written permission to test.',
    icon: 'fas fa-network-wired',
    iconClass: 'cyan-icon',
    badge: 'Network Security',
    badgeClass: 'badge-tools',
    category: 'security',
    tags: ['Python', 'Next.js', 'TypeScript', 'Port Scanning', 'Reporting'],
    github: 'https://github.com/AMALKRISHNA8/security-port-scanner',
    featured: true,
    status: 'Working tool',
    highlights: [
      'Modular scan, service and version detection',
      'Vulnerability checks with severity grouping',
      'Evidence capture and text report output',
      'Next.js dashboard for scan results',
    ],
  },
  {
    id: 'attendtrack',
    title: 'AttendTrack — Attendance Manager',
    description:
      'Attendance tracker for classes and small teams. React and TypeScript keep all records in the browser, so it runs with no server.',
    longDescription:
      'AttendTrack is a client-side attendance application built with React, TypeScript and Vite. A user creates lists, adds people and marks each person present or absent by date. The app stores records in browser storage, shows attendance history and calculates statistics per list. It needs no database or back end, which makes it quick to open and use on a laptop or phone.',
    icon: 'fas fa-clipboard-user',
    iconClass: 'purple-icon',
    badge: 'Web App',
    badgeClass: 'badge-web',
    category: 'fullstack',
    tags: ['React', 'TypeScript', 'Vite', 'Local Storage'],
    github: 'https://github.com/AMALKRISHNA8/AttendTrack',
    featured: false,
    status: 'Working application',
    highlights: [
      'Multiple attendance lists with add, edit and delete',
      'Present or absent marking by date',
      'Attendance history and per-list statistics',
      'All records kept in browser storage',
    ],
  },
  {
    id: 'login-analyzer',
    title: 'Login Attempt Analyzer',
    description:
      'Command-line Python tool. Reads a CSV log of login events and flags IP addresses that pass a failed-login threshold.',
    longDescription:
      'Login Attempt Analyzer is a small Python command-line tool for reading authentication logs. It expects a CSV file with timestamp, event, username and IP columns, checks that the columns exist, then counts FAILED_LOGIN events per IP address. It prints the total number of failures, a ranked list per address, and an alert on every address that reaches the threshold. The threshold is set with a command-line flag and defaults to three.',
    icon: 'fas fa-user-shield',
    iconClass: 'amber-icon',
    badge: 'Python Tool',
    badgeClass: 'badge-tools',
    category: 'tools',
    tags: ['Python', 'CSV', 'Command Line', 'Log Analysis'],
    github: 'https://github.com/AMALKRISHNA8/login-attempt-analyzer',
    featured: false,
    status: 'Working tool',
    highlights: [
      'Groups failed login events by IP address',
      'Configurable alert threshold, default three',
      'Validates the CSV columns before it runs',
      'Clear command-line error messages',
    ],
  },
  {
    id: 'portfolio-site',
    title: 'Portfolio Website',
    description:
      'This site. Next.js 14 and TypeScript with server components, a dark theme, responsive layout and reduced-motion support.',
    longDescription:
      'My portfolio is built with Next.js 14, React 18 and TypeScript. It uses server components for the sections, plain CSS Modules for layout and a small set of client components for the navigation, scroll reveal and contact form. The hero has a short boot sequence that is skipped when the visitor prefers reduced motion or has already seen it in the same session. The project cards are generated from one typed data file, so content changes happen in one place.',
    icon: 'fas fa-globe',
    iconClass: 'blue-icon',
    badge: 'Personal Site',
    badgeClass: 'badge-site',
    category: 'web',
    tags: ['Next.js', 'React', 'TypeScript', 'CSS Modules'],
    github: 'https://github.com/AMALKRISHNA8/portfolio',
    live: 'https://amalkrishnaak.vercel.app',
    featured: false,
    status: 'Live',
    highlights: [
      'Typed project data file drives every card',
      'Hero boot sequence with reduced-motion fallback',
      'Responsive from small phones to wide desktop',
      'Deployed on Vercel',
    ],
  },
  {
    id: 'zeroauth',
    title: 'ZeroAuth — Zero-Knowledge Proof Authentication',
    description:
      'Privacy-first login system. Users prove a credential, such as age or student status, with zk-SNARKs and share no personal data with the verifier.',
    longDescription:
      'ZeroAuth is a zero-knowledge proof authentication platform built as a KTU mini project in a team of four. A React Native and Expo wallet holds credentials and generates Groth16 zk-SNARK proofs with Circom circuits and snarkjs. Poseidon hashing binds credential attributes, and Ed25519 keys on the did:key standard give each wallet a decentralized identity. A Node.js and Express relay server keeps verification sessions in Supabase PostgreSQL with Row-Level Security. Verifier sites connect through QR codes and a JavaScript SDK, with SHA-256 proof replay protection and rate limiting. The repository holds the full project report.',
    icon: 'fas fa-fingerprint',
    iconClass: 'cyan-icon',
    badge: 'Zero-Knowledge',
    badgeClass: 'badge-network',
    category: 'security',
    tags: ['Circom', 'zk-SNARKs', 'React Native', 'Node.js', 'Supabase'],
    github: 'https://github.com/AMALKRISHNA8/report',
    githubLabel: 'View Project Report',
    featured: false,
    status: 'Mini project · Team of 4',
    highlights: [
      'Groth16 zk-SNARK proofs with Circom and snarkjs',
      'React Native wallet with Ed25519 did:key identity',
      'Relay server with Supabase RLS and session expiry',
      'QR-based passwordless flow with replay protection',
    ],
  },
  {
    id: 'taskflow',
    title: 'TaskFlow — Project Management Platform',
    description:
      'Full-stack team workspace. Projects, tasks, a drag-and-drop Kanban board, comments, roles and analytics all read and write to PostgreSQL.',
    longDescription:
      'TaskFlow is a full-stack project management platform. The front end uses React 18, TypeScript, Vite, Tailwind CSS, React Router and Recharts. The back end uses Node.js, Express, TypeScript, Zod, JWT and bcrypt. Data lives in PostgreSQL 17 through Prisma ORM. Users create workspaces, invite members as owner, admin or member, and manage projects and tasks with priorities, due dates and assignees. A persistent Kanban board saves each drop to the database. The app also has comments, an activity feed, a calendar, team and analytics views, plus a seed script with demo data. The repository is private.',
    icon: 'fas fa-diagram-project',
    iconClass: 'emerald-icon',
    badge: 'Full-Stack',
    badgeClass: 'badge-web',
    category: 'fullstack',
    tags: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    featured: false,
    status: 'Private repository',
    highlights: [
      'Workspaces with owner, admin and member roles',
      'Drag-and-drop Kanban board saved to PostgreSQL',
      'JWT auth with bcrypt password hashing',
      'Dashboard, calendar, team, analytics and activity views',
    ],
  },
  {
    id: 'foodbridge',
    title: 'FoodBridge — Surplus Food Redistribution',
    description:
      'Full-stack platform that connects food businesses with NGOs and community kitchens to share safe surplus food across Kerala.',
    longDescription:
      'FoodBridge links food donors such as restaurants, bakeries and supermarkets with receivers such as NGOs, orphanages and community kitchens. Donors post surplus food listings with category, quantity, pickup location on a Leaflet map and a safe-use deadline. Receivers browse listings and send requests, and donors approve or reject them. An expiry sweep marks expired food and sends notifications before the deadline. The front end uses React 18, TypeScript, Vite, Tailwind CSS and Leaflet. The back end uses Node.js, Express, Zod, JWT and bcrypt with a SQLite database on node:sqlite. Donor, receiver and admin roles each have their own dashboard. The repository is private.',
    icon: 'fas fa-bowl-food',
    iconClass: 'purple-icon',
    badge: 'Full-Stack',
    badgeClass: 'badge-web',
    category: 'fullstack',
    tags: ['React', 'TypeScript', 'Express', 'SQLite', 'Leaflet', 'Zod'],
    featured: false,
    status: 'Private repository',
    highlights: [
      'Donor, receiver and admin roles with separate dashboards',
      'Listings with map location and safe-use deadlines',
      'Request and approval flow with notifications',
      'Expiry sweep warns owners before food expires',
    ],
  },
  {
    id: 'python-cybersecurity-basics',
    title: 'Python Cybersecurity Basics',
    description:
      'Small Python exercises from my early security practice: a password strength checker and a SHA-256 file hash generator.',
    longDescription:
      'This repository collects beginner Python scripts written while learning practical security basics. password_checker.py asks for a password and scores it on length, uppercase letters, lowercase letters, digits and special characters. file_hash_generator.py reads a file in 4 KB chunks and prints its SHA-256 hash, which helps check file integrity. The code uses only the Python standard library, with the re and hashlib modules. The repository is private.',
    icon: 'fab fa-python',
    iconClass: 'amber-icon',
    badge: 'Python Tool',
    badgeClass: 'badge-tools',
    category: 'tools',
    tags: ['Python', 'SHA-256', 'Hashing', 'Regex'],
    featured: false,
    status: 'Private repository',
    highlights: [
      'Password strength checker script',
      'SHA-256 file hash generator',
      'Uses only the Python standard library',
      'Reads files in 4 KB chunks',
    ],
  },
];

export default projects;
