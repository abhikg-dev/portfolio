export type IconKey =
  | "user"
  | "briefcase"
  | "layers"
  | "scan"
  | "graduation"
  | "code"
  | "folder"
  | "award"
  | "mail"
  | "linkedin"
  | "github"
  | "barChart"
  | "package"
  | "creditCard"
  | "fileCheck"
  | "gauge"
  | "shieldCheck"
  | "upload"
  | "gitCompare"
  | "checkCircle"
  | "layout"
  | "server"
  | "database"
  | "plug";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface LedgerRow {
  label: string;
  value: string;
}

export interface WorkItem {
  title: string;
  description: string;
  highlights: string[];
  tags: string[];
  icon: IconKey;
}

export interface ScannerStep {
  step: string;
  title: string;
  description: string;
  icon: IconKey;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  note: string;
}

export interface SkillGroup {
  title: string;
  icon: IconKey;
  items: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectItem {
  title: string;
  status?: string;
  description: string;
  highlights: string[];
  tags: string[];
  links: ProjectLink[];
  icon: IconKey;
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  icon: IconKey;
  external?: boolean;
}

export const portfolioData = {
  seo: {
    title: "Abhishek Kumar Gupta — Software Engineer",
    description:
      "Portfolio of Abhishek Kumar Gupta — Software Engineer at PaperBill building billing, inventory, accounting, and Gemini AI software for businesses in India and the Gulf.",
  },
  brand: {
    monogram: "AKG",
    name: "Abhishek Gupta",
  },
  nav: [
    { id: "about", label: "About", href: "#about" },
    { id: "work", label: "Work", href: "#work" },
    { id: "scanner", label: "AI Scanner", href: "#scanner" },
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "contact", label: "Contact", href: "#contact" },
  ] satisfies NavItem[],
  hero: {
    badge: "Software Engineer @ PaperBill",
    greeting: "Hi, I'm",
    name: "Abhishek Kumar Gupta",
    subtitle:
      "I build billing, inventory, and accounting software for businesses in India and the Gulf—from the database to the screen.",
    location: "Faridabad, Haryana, India",
    primaryCta: { label: "See My Work", href: "#work" },
    secondaryCta: { label: "Get In Touch", href: "#contact" },
    resume: { label: "Download CV", href: "/Abhishek-Kumar-Gupta-Resume.pdf" },
    ledger: {
      header: "PaperBill · Core Systems",
      status: "PRODUCTION",
      rows: [
        { label: "Bill Scanning", value: "Gemini AI + SAP PDF" },
        { label: "Business Reports", value: "Server-Side Paging" },
        { label: "Stock Tracking", value: "Batch · Serial · FIFO" },
        { label: "Payments", value: "Cash · Bank · OMR/KWD" },
        { label: "Projects", value: "Budgets & Contracts" },
        { label: "Deployment", value: "Electron + Web" },
      ] satisfies LedgerRow[],
      footerId: "INV-2026-ABHI",
    },
  },
  about: {
    num: "01",
    title: "About Me",
    paragraphs: [
      "I am a software engineer at PaperBill, building reliable billing, inventory, and accounting software for businesses across India and the Gulf—from SQLite schema tuning right up to desktop and web interfaces.",
      "My day-to-day work combines React, Next.js, TypeScript, Node.js, Electron, and Google Gemini to solve practical problems around financial precision, high-volume reporting, stock auditing, and automated supplier invoice parsing.",
    ],
    focusLabel: "Core Focus Areas",
    focusTags: [
      "Billing & Multi-Currency Accounting",
      "Gemini AI Document Parsing",
      "FIFO & Batch Inventory",
      "SQLite Read/Write Tuning",
      "Desktop + Web Apps",
    ],
  },
  work: {
    num: "02",
    title: "Selected Work at PaperBill",
    subtitle:
      "Three areas of the product in more detail: reporting, inventory, and performance.",
    items: [
      {
        title: "Business Reports",
        description:
          "Sales, purchase, stock, party, expense, and project reports that share one set of filter and table components.",
        highlights: [
          "Filtering and paging handled on the server",
          "New reports start from the same reusable base",
        ],
        tags: ["React", "TypeScript", "Express", "SQLite"],
        icon: "barChart",
      },
      {
        title: "Inventory Tracking",
        description:
          "Follows each serial number and batch through purchases, sales, returns, and warehouse transfers.",
        highlights: [
          "Stock value calculated with FIFO",
          "Stock audit screen compares physical counts with system stock",
        ],
        tags: ["Node.js", "SQLite", "React"],
        icon: "package",
      },
      {
        title: "Performance",
        description:
          "Reduced the data each screen loads by using summary endpoints, paged lists, and lazy-loaded windows.",
        highlights: [
          "Home page loads from a summary endpoint",
          "SQLite WAL mode keeps reads running during writes",
        ],
        tags: ["Next.js", "Express", "SQLite"],
        icon: "gauge",
      },
    ] satisfies WorkItem[],
  },
  scanner: {
    num: "03",
    title: "AI Bill Scanner Pipeline",
    subtitle:
      "Typing long supplier bills by hand is slow—this four-stage workflow turns a paper photo or PDF invoice into a verified purchase entry.",
    steps: [
      {
        step: "01",
        title: "Upload",
        description:
          "User uploads a bill photo or PDF. Images are cleaned up and normalized before extraction begins.",
        icon: "upload",
      },
      {
        step: "02",
        title: "Read",
        description:
          "Google Gemini reads the bill with a fallback model for reliability; SAP invoices parse directly from PDF text.",
        icon: "scan",
      },
      {
        step: "03",
        title: "Match",
        description:
          "Line items match against existing catalog inventory, preserving units, free quantities, batches, and serials.",
        icon: "gitCompare",
      },
      {
        step: "04",
        title: "Check & Save",
        description:
          "User reviews and edits every field; new catalog items are created only when the purchase is confirmed.",
        icon: "checkCircle",
      },
    ] satisfies ScannerStep[],
  },
  experience: {
    num: "04",
    title: "Experience",
    roles: [
      {
        company: "PaperBill",
        role: "Software Engineer",
        period: "Dec 2025 – Present",
        location: "Full-time · On-site, Faridabad, Haryana",
        bullets: [
          "Took ownership of the Projects module from database design to UI, delivering budgets, phases, profitability reports and a dashboard without changing existing customer data",
          "Traced slow queries and added SQLite indexes, cutting project dashboard load time from 33 s to 0.24 s and three reports by about 99% in tests on 110,000 documents",
          "Designed REST APIs in Express and built 20+ React business reports on SQLite with server-side pagination",
          "Built AI bill scanning with Google Gemini, using PDF.js to read SAP invoices accurately without AI delays",
          "Implemented serial and batch inventory tracking with warehouse-level stock and FIFO valuation",
          "Built multi-user access with custom roles, letting business owners limit what each staff member can see and do across customers, suppliers, reports and purchase prices",
          "Improved dashboard, billing and POS performance with Redux Toolkit and RTK Query, using paged data loading, better cache handling and lazy-loaded dialogs",
          "Investigated and resolved 70+ issues in a live billing product across payments, inventory and reports",
          "Deployed the backend server on AWS EC2, and tested and prepared Windows and macOS desktop releases, built and published through a GitHub Actions CI/CD pipeline",
        ],
        tags: ["React", "Next.js", "TypeScript", "Redux Toolkit", "Node.js", "SQLite", "Electron", "Google Gemini", "CI/CD", "GitHub Actions", "AWS EC2"],
      },
      {
        company: "PaperBill",
        role: "Software Engineer Intern",
        period: "Jun 2025 – Dec 2025",
        location: "Internship · Hybrid",
        bullets: [
          "Created multiple invoice templates in React for viewing and printing customer bills",
          "Added support for eight languages, including Hindi, Marathi, Telugu and Arabic, with English as the default",
        ],
        tags: ["React", "Next.js"],
      },
    ] satisfies ExperienceItem[],
  },
  education: {
    num: "05",
    title: "Education",
    degrees: [
      {
        degree: "Master of Computer Applications (MCA)",
        institution: "Lovely Professional University, Jalandhar",
        period: "Completed 2024",
        note: "Postgraduate degree in Computer Applications",
      },
    ] satisfies EducationItem[],
  },
  skills: {
    num: "06",
    title: "Technical Skills",
    groups: [
      {
        title: "Frontend",
        icon: "layout",
        items: ["React", "Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS"],
      },
      {
        title: "Backend & APIs",
        icon: "server",
        items: ["Node.js", "Express", "REST APIs"],
      },
      {
        title: "Data & Desktop",
        icon: "database",
        items: ["SQLite", "MongoDB", "MySQL", "Electron"],
      },
      {
        title: "AI & Integrations",
        icon: "plug",
        items: ["Google Gemini", "WhatsApp Messaging", "Barcode Scanning", "PDF Reading"],
      },
    ] satisfies SkillGroup[],
  },
  projects: {
    num: "07",
    title: "Personal Projects",
    items: [
      {
        title: "Book Review Platform",
        status: "In Progress",
        description:
          "A React app paired with an Express and MongoDB API for discovering books, rating titles, and publishing community reviews.",
        highlights: [
          "JWT authentication with hashed password security",
          "Separate React client and Express + MongoDB REST API",
        ],
        tags: ["React", "Express", "MongoDB", "JWT"],
        links: [
          { label: "App Code", href: "https://github.com/abhikg-dev/book-review-platform" },
          { label: "API Code", href: "https://github.com/abhikg-dev/book-review-platform-bck" },
        ],
        icon: "folder",
      },
      {
        title: "News Portal",
        description:
          "A React news reader displaying top headlines from NewsAPI across seven categories including business, health, sports, and technology.",
        highlights: [
          "7 curated news categories with pagination",
          "Direct links to full external articles",
        ],
        tags: ["React", "NewsAPI", "JavaScript"],
        links: [
          { label: "View Code", href: "https://github.com/abhikg-dev/newsportal" },
        ],
        icon: "folder",
      },
      {
        title: "Online Complaint Portal",
        description:
          "A PHP and MySQL portal enabling students to submit departmental complaints and feedback with a searchable admin view.",
        highlights: [
          "Student complaint and feedback submission workflow",
          "Admin list searchable by registration number",
        ],
        tags: ["PHP", "MySQL", "HTML/CSS"],
        links: [
          { label: "View Code", href: "https://github.com/abhikg-dev/Online-Complain-Portal" },
        ],
        icon: "folder",
      },
    ] satisfies ProjectItem[],
  },
  contact: {
    num: "08",
    title: "Get In Touch",
    email: "abhishek.gupta.8804@gmail.com",
    links: [
      {
        label: "Email",
        value: "abhishek.gupta.8804@gmail.com",
        href: "mailto:abhishek.gupta.8804@gmail.com",
        icon: "mail",
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/in/abhikg",
        href: "https://www.linkedin.com/in/abhikg/",
        icon: "linkedin",
        external: true,
      },
      {
        label: "GitHub",
        value: "github.com/abhikg-dev",
        href: "https://github.com/abhikg-dev",
        icon: "github",
        external: true,
      },
    ] satisfies ContactLink[],
  },
  footer: {
    text: "Abhishek Kumar Gupta · Built with Next.js",
  },
};
