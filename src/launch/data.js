export const person = {
  name: "Pratyush Purohit",
  role: "Full-stack engineer",
  email: "purohit.pratyush05@gmail.com",
  phone: "+91 9937392096",
  phoneHref: "tel:+919937392096",
  location: "Pune, India",
  resume: `${process.env.PUBLIC_URL}/Pratyush_Purohit_Resume.pdf`,
  linkedin: "https://www.linkedin.com/in/pratyushpurohit",
  github: "https://github.com/Pratyush-05",
  x: "https://twitter.com/iprotweet",
  oddball: "https://www.instagram.com/the.odd.ball_/",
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
      { id: "mc-perf", text: "Improved application performance by 30% by migrating legacy reporting systems to a modern Operational Reports platform." },
      { id: "mc-fullstack", text: "Delivered full-stack features in React, TypeScript, Java, Spring Boot and Oracle SQL for report discovery, user access management, customer entitlements and multi-entity reporting." },
      { id: "mc-mfe", text: "Designed a React micro-frontend architecture (Module Federation) so an AI-powered chatbot ships independently inside the reporting app across test, pre-production and production." },
      { id: "mc-debug", text: "Cut complex debugging time by 70 to 75% with AI-assisted root-cause analysis workflows built on GitHub Copilot and MCP." },
      { id: "mc-agent", text: "Built an LLM root-cause agent on Claude that investigates incidents through read-only Splunk, Jenkins and Bitbucket MCP tools and returns structured findings with confidence labels." },
      { id: "mc-mcp", text: "Built a zero-dependency Node.js MCP server (11 tools) over 30+ repositories that traces code to PRs and Jira, maps cross-service impact and serves each repo's context to AI agents." },
      { id: "mc-cac", text: "Started Context as Code, a team program that keeps AI-readable docs (API contracts, design decisions) in each repo, drafted by an LLM pipeline and kept current by a Jenkins PR check." },
      { id: "mc-portal", text: "Built a deployment-intelligence portal solo (React 19, Spring Boot 4, Java 21, 100+ REST endpoints) that proves the exact commit running for 24 services across 4 environments, with release-readiness checks and Go/No-go verdicts." },
      { id: "mc-vuln", text: "Remediated open-source vulnerabilities in 4 services with zero regressions (3,800+ tests passing)." },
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
      { id: "acn-search", text: "Reduced search time from 7 seconds to 3 seconds by redesigning search and optimising database queries." },
      { id: "acn-ui", text: "Raised user engagement and satisfaction by 25% by redesigning key UI components with instant search, filters and sorting." },
      { id: "acn-forms", text: "Cut client infrastructure deployment time by 40% with Angular reactive-form pages for an AWS cloud-setup web app." },
      { id: "acn-lib", text: "Built reusable Angular chart, map and table components for an Accenture UI library, with Jasmine and Karma unit tests." },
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
      { id: "aux-app", text: "Built the company's front-end application in React, turning UX and business requirements into UI." },
      { id: "aux-api", text: "Worked with the backend team to define JSON schemas and integrate APIs with the UI." },
    ],
    stack: ["React", "Jest", "Tailwind CSS"],
  },
];

export const projects = [
  {
    id: "proj-portal",
    title: "Deployment-intelligence portal",
    kind: "internal",
    text: "Built solo at Mastercard: proves the exact commit running for 24 services in 4 environments by chaining Jenkins, Artifactory and Bitbucket evidence, with Splunk health checks, Teams alerts and automated release readiness.",
    stack: ["React 19", "Spring Boot 4", "Java 21", "Jenkins", "Splunk"],
  },
  {
    id: "proj-mcp",
    title: "Code-context MCP server",
    kind: "internal",
    text: "A zero-dependency Node.js MCP server with hand-written JSON-RPC and 11 tools over 30+ repositories. Traces code via git blame to PRs and Jira, maps cross-service impact and serves each repo's context to AI agents.",
    stack: ["Node.js", "MCP", "JSON-RPC", "Git"],
  },
  {
    id: "proj-agent",
    title: "LLM root-cause agent",
    kind: "internal",
    writeup: true,
    text: "A Claude-based agent that investigates production incidents from a Spring Boot evidence pack using read-only Splunk, Jenkins and Bitbucket MCP tools, returning JSON-schema output with confidence labels. Runs automatically on production outages.",
    stack: ["Claude", "MCP", "Spring Boot", "Splunk"],
  },
  {
    id: "proj-hitl",
    title: "Human-in-the-loop AI automation",
    kind: "internal",
    text: "An approval-gated MCP server that previews every Jira and Confluence write before it happens, and a PR review bot on headless Claude Code that posts only after approval in Teams.",
    stack: ["Python", "FastMCP", "Claude Code"],
  },
  {
    id: "proj-expense",
    title: "Expense tracker",
    kind: "side",
    link: "https://github.com/Pratyush-05/apna-ynab",
    text: "A responsive app to track expenses and manage a personal budget.",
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

// The hero's release cards. Each one links to its changelog entry.
export const releases = [
  {
    id: "now",
    tab: "Current",
    company: "Mastercard",
    when: "May 2025 to now",
    role: "Software Engineer II",
    entry: "changelog-mastercard",
    highlights: [
      "LLM root-cause agent on Claude",
      "Code-context MCP server over 30+ repos",
      "Micro-frontend chatbot with Module Federation",
      "Deployment-intelligence portal, built solo",
    ],
  },
  {
    id: "acn",
    tab: "2021 to 2025",
    company: "Accenture",
    when: "June 2021 to May 2025",
    role: "Associate, then Application Development Analyst",
    entry: "changelog-accenture",
    highlights: [
      "Search cut from 7 seconds to 3",
      "25% higher engagement after a UI redesign",
      "40% faster client infrastructure deployment",
      "Reusable Angular chart, map and table library",
    ],
  },
  {
    id: "beta",
    tab: "Beta",
    company: "Auxentios",
    when: "January to April 2021",
    role: "Front-end intern",
    entry: "changelog-auxentios",
    highlights: [
      "Built the company's front end in React",
      "Defined JSON schemas with the backend team",
    ],
  },
];

// Real figures from the resume. Each one links to the line it comes from.
export const stats = [
  { value: "30%", label: "faster reporting after a legacy migration", cite: "mc-perf" },
  { value: "70 to 75%", label: "less time spent on complex debugging", cite: "mc-debug" },
  { value: "24", label: "services tracked across 4 environments", cite: "mc-portal" },
  { value: "3,800+", label: "tests still passing after security fixes", cite: "mc-vuln" },
  { value: "7s to 3s", label: "search time after a redesign", cite: "acn-search" },
  { value: "18,000+", label: "users on the reporting platform", cite: "intro" },
];

export const features = [
  {
    id: "fullstack",
    size: "wide",
    title: "Full-stack product work",
    text: "React and TypeScript on the front, Java and Spring Boot behind it, Oracle underneath. Report discovery, access management, entitlements and multi-entity reporting for a global payments platform.",
  },
  {
    id: "ai",
    size: "tall",
    title: "AI agents and MCP",
    text: "Agents that read logs, builds and code through read-only MCP tools, cite their evidence and say how sure they are. Plus the context pipelines that keep them accurate.",
  },
  {
    id: "frontend",
    title: "Front-end architecture",
    text: "Micro-frontends with Module Federation, and reusable chart, map and table components with unit tests.",
  },
  {
    id: "perf",
    title: "Performance",
    text: "30% faster reporting after a migration, and search cut from 7 seconds to 3.",
  },
  {
    id: "release",
    title: "Release confidence",
    text: "A portal that proves the exact commit running in every environment, with Go/No-go verdicts.",
  },
  {
    id: "quality",
    title: "Security and quality",
    text: "Open-source vulnerabilities fixed in 4 services with zero regressions.",
  },
];

// How each job's bullets read as a changelog.
export const changes = {
  mastercard: [
    { kind: "added", ids: ["mc-agent", "mc-mcp", "mc-cac", "mc-portal", "mc-mfe", "mc-fullstack"] },
    { kind: "improved", ids: ["mc-perf", "mc-debug"] },
    { kind: "fixed", ids: ["mc-vuln"] },
  ],
  accenture: [
    { kind: "improved", ids: ["acn-search", "acn-ui", "acn-forms"] },
    { kind: "added", ids: ["acn-lib"] },
  ],
  auxentios: [{ kind: "added", ids: ["aux-app", "aux-api"] }],
};
