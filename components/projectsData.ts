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
  github: string;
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
];

export default projects;
