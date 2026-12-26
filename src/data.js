export const person = {
  name: "Pratyush Purohit",
  role: "Full-stack engineer",
  title: "Software Engineer II at Mastercard",
  email: "purohit.pratyush05@gmail.com",
  phone: "+91 9937392096",
  phoneHref: "tel:+919937392096",
  location: "Pune, India",
  resume: `${process.env.PUBLIC_URL}/Pratyush_Purohit_Resume.pdf`,
  linkedin: "https://www.linkedin.com/in/pratyushpurohit",
  github: "https://github.com/Pratyush-05",
  x: "https://twitter.com/iprotweet",
  oddball: "https://www.instagram.com/the.odd.ball_/",
  intro:
    "Software Engineer II at Mastercard with 5+ years of experience. I build features for a global payments reporting platform with 18,000+ users, and the LLM agents and MCP tooling that cut our complex debugging time by 70 to 75%.",
  availability: "Open to senior full-stack and AI engineering roles",
};

export const experience = [
  {
    id: "mastercard",
    company: "Mastercard",
    role: "Software Engineer II, Operational Reports",
    location: "Pune, India",
    dates: "May 2025 to now",
    bullets: [
      { id: "mc-perf", text: "Migrated legacy reporting systems to a modern Operational Reports platform, improving application performance by 30%." },
      { id: "mc-fullstack", text: "Delivered full-stack features in React, TypeScript, Java, Spring Boot and Oracle SQL: report discovery, user access management, customer entitlements and multi-entity reporting." },
      { id: "mc-mfe", text: "Designed a React micro-frontend architecture with Module Federation, so an AI chatbot ships independently inside the reporting app, from test through pre-production to production." },
      { id: "mc-debug", text: "Cut complex debugging time by 70 to 75% with AI-assisted root-cause workflows on GitHub Copilot and MCP." },
      { id: "mc-agent", text: "Built an LLM root-cause agent on Claude that investigates incidents through read-only Splunk, Jenkins and Bitbucket MCP tools and reports structured findings with confidence labels." },
      { id: "mc-mcp", text: "Built a zero-dependency Node.js MCP server with 11 tools over 30+ repositories. It traces code to PRs and Jira, maps cross-service impact and gives AI agents each repo's context." },
      { id: "mc-cac", text: "Started Context as Code, a team program that keeps AI-readable docs (API contracts, design decisions) in every repo. An LLM pipeline drafts them and a Jenkins PR check keeps them current." },
      { id: "mc-portal", text: "Built a deployment-intelligence portal solo (React 19, Spring Boot 4, Java 21, 100+ REST endpoints). It proves the exact commit running for 24 services across 4 environments and gives Go/No-go release verdicts." },
      { id: "mc-vuln", text: "Remediated open-source vulnerabilities in 4 services with zero regressions and 3,800+ tests passing." },
    ],
    stack: ["React", "TypeScript", "Java", "Spring Boot", "Oracle", "MCP", "Claude", "Jenkins", "Kubernetes", "Splunk"],
  },
  {
    id: "accenture",
    company: "Accenture",
    role: "Application Development Analyst, promoted from Associate in 2022",
    location: "Pune, India",
    dates: "June 2021 to May 2025",
    bullets: [
      { id: "acn-search", text: "Cut search time from 7 seconds to 3 by redesigning search and optimising database queries." },
      { id: "acn-ui", text: "Raised user engagement and satisfaction by 25% with redesigned UI components: instant search, filters and sorting." },
      { id: "acn-forms", text: "Cut client infrastructure deployment time by 40% with Angular reactive-form pages for an AWS cloud-setup app." },
      { id: "acn-lib", text: "Built reusable Angular chart, map and table components for Accenture's UI library, unit tested with Jasmine and Karma." },
    ],
    stack: ["Angular", "TypeScript", "Angular Material", "REST APIs", "Jasmine", "Karma"],
  },
  {
    id: "auxentios",
    company: "Auxentios Technologies",
    role: "Front-end intern",
    location: "Bhubaneswar, Odisha",
    dates: "January 2021 to April 2021",
    bullets: [
      { id: "aux-app", text: "Built the company's front-end application in React, turning UX and business requirements into working UI." },
      { id: "aux-api", text: "Defined JSON schemas with the backend team and wired the APIs into the UI." },
    ],
    stack: ["React", "Jest", "Tailwind CSS"],
  },
];

export const projects = [
  {
    id: "proj-portal",
    featured: true,
    title: "Deployment-intelligence portal",
    kind: "internal",
    text: "Built independently. Chains Jenkins, Artifactory and Bitbucket evidence to prove the exact commit running for 24 services in 4 environments, with Splunk health checks, Teams alerts and automated release readiness.",
    stack: ["React 19", "Spring Boot 4", "Java 21", "Jenkins", "Splunk"],
  },
  {
    id: "proj-mcp",
    title: "Code-context MCP server",
    kind: "internal",
    text: "A zero-dependency server with hand-written JSON-RPC and 11 tools over 30+ repositories. Traces code through git blame to its PR and Jira ticket, maps cross-service impact and serves each repo's context to AI agents.",
    stack: ["Node.js", "MCP", "JSON-RPC", "Git"],
  },
  {
    id: "proj-agent",
    featured: true,
    title: "LLM root-cause agent",
    kind: "internal",
    writeup: true,
    text: "Investigates production incidents from a Spring Boot evidence pack with read-only Splunk, Jenkins and Bitbucket MCP tools, and returns schema-checked findings with confidence labels. Runs automatically on production outages.",
    stack: ["Claude", "MCP", "Spring Boot", "Splunk"],
  },
  {
    id: "proj-hitl",
    title: "Human-in-the-loop automation",
    kind: "internal",
    text: "An approval-gated MCP server that previews every Jira and Confluence change before it is made, and a PR review bot on headless Claude Code that posts only after approval in Teams.",
    stack: ["Python", "FastMCP", "Claude Code"],
  },
  {
    id: "proj-expense",
    title: "Expense tracker",
    kind: "side",
    link: "https://github.com/Pratyush-05/apna-ynab",
    text: "A responsive web app for tracking expenses and managing a personal budget.",
    stack: ["React", "JavaScript", "Material UI"],
  },
  {
    id: "proj-typing",
    title: "Speed typing test",
    kind: "side",
    link: "https://github.com/Pratyush-05/speedtypingapp",
    text: "Measures typing speed and accuracy, built with React Hooks and input validation.",
    stack: ["React", "JavaScript", "Bootstrap"],
  },
];

export const skills = [
  { group: "AI engineering", items: ["Claude Code", "Model Context Protocol (MCP)", "LLM agents", "Context engineering", "GitHub Copilot"] },
  { group: "Languages", items: ["Java", "TypeScript", "JavaScript", "Python", "SQL"] },
  { group: "Front end", items: ["React", "Angular", "Micro-frontends (Module Federation)"] },
  { group: "Back end", items: ["Spring Boot", "Node.js", "Microservices", "REST APIs"] },
  { group: "Data", items: ["Oracle", "MongoDB"] },
  { group: "DevOps and quality", items: ["Jenkins", "Kubernetes", "Splunk", "JUnit", "Playwright", "SonarQube"] },
];

export const education = {
  school: "College of Engineering and Technology, Bhubaneswar",
  degree: "B.Tech in Information Technology",
  dates: "2017 to 2021",
  grade: "CGPA 8.93 out of 10",
};

// The hero's release cards. Each one links to its entry on the About page.
export const releases = [
  {
    id: "now",
    tab: "Mastercard",
    label: "Current role",
    company: "Mastercard",
    when: "May 2025 to now",
    role: "Software Engineer II",
    entry: "changelog-mastercard",
    highlights: [
      "Cut complex debugging time by 70 to 75%",
      "Built an LLM root-cause agent on Claude",
      "Improved application performance by 30%",
      "Built a deployment portal for 24 services, solo",
    ],
  },
  {
    id: "acn",
    tab: "Accenture",
    label: "Previous role",
    company: "Accenture",
    when: "June 2021 to May 2025",
    role: "Application Development Analyst",
    entry: "changelog-accenture",
    highlights: [
      "Reduced search time from 7 seconds to 3",
      "Raised user engagement by 25%",
      "Cut client deployment time by 40%",
      "Built reusable Angular UI components",
    ],
  },
  {
    id: "beta",
    tab: "Auxentios",
    label: "Internship",
    company: "Auxentios",
    when: "January to April 2021",
    role: "Front-end intern",
    entry: "changelog-auxentios",
    highlights: [
      "Built the company's front end in React",
      "Integrated APIs with the backend team",
    ],
  },
];

// Real figures from the resume. Each one links to its line on the About page.
export const stats = [
  { value: "30%", label: "better application performance after a legacy migration", cite: "mc-perf" },
  { value: "70 to 75%", label: "less time on complex debugging, using AI agents", cite: "mc-debug" },
  { value: "24", label: "services tracked across 4 environments by a portal I built", cite: "mc-portal" },
  { value: "3,800+", label: "tests passing after security fixes, zero regressions", cite: "mc-vuln" },
  { value: "7s to 3s", label: "search time after I redesigned it", cite: "acn-search" },
  { value: "18,000+", label: "users on the platform I work on", cite: "intro" },
];

export const features = [
  {
    id: "fullstack",
    size: "wide",
    title: "Full-stack product engineering",
    text: "React and TypeScript front ends, Java and Spring Boot services and Oracle SQL. I deliver report discovery, user access management, customer entitlements and multi-entity reporting for a global payments platform.",
  },
  {
    id: "ai",
    size: "tall",
    title: "AI engineering and MCP",
    text: "LLM agents that investigate incidents through read-only MCP tools and report findings with confidence labels, plus an MCP server and documentation pipeline that give agents accurate context across 30+ repositories.",
  },
  {
    id: "frontend",
    title: "Front-end architecture",
    text: "Micro-frontend architecture with Module Federation, so an AI chatbot deploys independently. Reusable chart, map and table components with unit tests.",
  },
  {
    id: "perf",
    title: "Performance",
    text: "Improved application performance by 30% through a legacy migration. Reduced search time from 7 seconds to 3.",
  },
  {
    id: "release",
    title: "Release engineering",
    text: "A portal that verifies the exact commit running for 24 services in 4 environments and gives Go/No-go release verdicts.",
  },
  {
    id: "quality",
    title: "Security and quality",
    text: "Fixed open-source vulnerabilities in 4 services with zero regressions across 3,800+ tests.",
  },
];

// The order each role's bullets appear in, strongest results first.
export const changes = {
  mastercard: ["mc-debug", "mc-agent", "mc-perf", "mc-portal", "mc-mcp", "mc-mfe", "mc-fullstack", "mc-cac", "mc-vuln"],
  accenture: ["acn-search", "acn-ui", "acn-forms", "acn-lib"],
  auxentios: ["aux-app", "aux-api"],
};
