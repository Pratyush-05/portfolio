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
      { id: "mc-fullstack", text: "Shipped full-stack features in React, TypeScript, Java, Spring Boot and Oracle SQL: report discovery, user access management, customer entitlements and multi-entity reporting." },
      { id: "mc-mfe", text: "Designed a React micro-frontend architecture with Module Federation, so an AI chatbot ships independently inside the reporting app, from test through pre-production to production." },
      { id: "mc-debug", text: "Cut complex debugging time by 70 to 75% with AI-assisted root-cause workflows on GitHub Copilot and MCP." },
      { id: "mc-agent", text: "Built an LLM root-cause agent on Claude that investigates incidents through read-only Splunk, Jenkins and Bitbucket MCP tools and reports structured findings with confidence labels." },
      { id: "mc-mcp", text: "Built a zero-dependency Node.js MCP server with 11 tools over 30+ repositories. It traces code to PRs and Jira, maps cross-service impact and gives AI agents each repo's context." },
      { id: "mc-cac", text: "Started Context as Code, a team program that keeps AI-readable docs (API contracts, design decisions) in every repo. An LLM pipeline drafts them and a Jenkins PR check keeps them current." },
      { id: "mc-portal", text: "Built a deployment-intelligence portal solo (React 19, Spring Boot 4, Java 21, 100+ REST endpoints). It proves the exact commit running for 24 services across 4 environments and gives Go/No-go release verdicts." },
      { id: "mc-vuln", text: "Fixed open-source vulnerabilities in 4 services with zero regressions and 3,800+ tests passing." },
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
    title: "Deployment-intelligence portal",
    kind: "internal",
    text: "Built solo. Chains Jenkins, Artifactory and Bitbucket evidence to prove the exact commit running for 24 services in 4 environments, with Splunk health checks, Teams alerts and automated release readiness.",
    stack: ["React 19", "Spring Boot 4", "Java 21", "Jenkins", "Splunk"],
  },
  {
    id: "proj-mcp",
    title: "Code-context MCP server",
    kind: "internal",
    text: "Zero dependencies, hand-written JSON-RPC, 11 tools over 30+ repositories. Follows code through git blame to its PR and Jira ticket, maps cross-service impact and serves each repo's context to AI agents.",
    stack: ["Node.js", "MCP", "JSON-RPC", "Git"],
  },
  {
    id: "proj-agent",
    title: "LLM root-cause agent",
    kind: "internal",
    writeup: true,
    text: "Investigates production incidents from a Spring Boot evidence pack with read-only Splunk, Jenkins and Bitbucket MCP tools, and returns schema-checked findings with confidence labels. Runs on its own whenever production goes down.",
    stack: ["Claude", "MCP", "Spring Boot", "Splunk"],
  },
  {
    id: "proj-hitl",
    title: "Human-in-the-loop automation",
    kind: "internal",
    text: "An MCP server that previews every Jira and Confluence write and waits for a yes. Plus a PR review bot on headless Claude Code that posts only after approval in Teams.",
    stack: ["Python", "FastMCP", "Claude Code"],
  },
  {
    id: "proj-expense",
    title: "Expense tracker",
    kind: "side",
    link: "https://github.com/Pratyush-05/apna-ynab",
    text: "Track spending and stay on budget, on any screen size.",
    stack: ["React", "JavaScript", "Material UI"],
  },
  {
    id: "proj-typing",
    title: "Speed typing test",
    kind: "side",
    link: "https://github.com/Pratyush-05/speedtypingapp",
    text: "Measures your typing speed and accuracy. Built with React Hooks and input validation.",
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
      "LLM root-cause agent, built on Claude",
      "MCP server spanning 30+ repos",
      "AI chatbot shipped as a micro-frontend",
      "Deployment portal for 24 services, built solo",
    ],
  },
  {
    id: "acn",
    tab: "Previous",
    company: "Accenture",
    when: "June 2021 to May 2025",
    role: "Associate, then Application Development Analyst",
    entry: "changelog-accenture",
    highlights: [
      "Search time cut from 7s to 3s",
      "Engagement up 25% after a UI redesign",
      "Client infrastructure deploys 40% faster",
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
      "Built the company's React front end",
      "Defined JSON schemas with the backend team",
    ],
  },
];

// Real figures from the resume. Each one links to the line it comes from.
export const stats = [
  { value: "30%", label: "better app performance after a legacy migration", cite: "mc-perf" },
  { value: "70 to 75%", label: "less time on complex debugging", cite: "mc-debug" },
  { value: "24", label: "services tracked across 4 environments", cite: "mc-portal" },
  { value: "3,800+", label: "tests still green after security fixes", cite: "mc-vuln" },
  { value: "7s to 3s", label: "search time after a redesign", cite: "acn-search" },
  { value: "18,000+", label: "users on the reporting platform", cite: "intro" },
];

export const features = [
  {
    id: "fullstack",
    size: "wide",
    title: "The whole stack",
    text: "React and TypeScript up front, Java and Spring Boot behind, Oracle underneath. Report discovery, access management, entitlements and multi-entity reporting for a global payments platform.",
  },
  {
    id: "ai",
    size: "tall",
    title: "AI agents and MCP",
    text: "Agents that read logs, builds and code through read-only MCP tools, show their evidence and say how sure they are. Plus the context pipeline that keeps them honest.",
  },
  {
    id: "frontend",
    title: "Front-end architecture",
    text: "Micro-frontends with Module Federation, so a chatbot ships on its own schedule. Reusable chart, map and table components, with tests.",
  },
  {
    id: "perf",
    title: "Performance",
    text: "30% better performance after a legacy migration. Search down from 7 seconds to 3.",
  },
  {
    id: "release",
    title: "Release confidence",
    text: "Know the exact commit running in every environment, and get a Go/No-go call before each release.",
  },
  {
    id: "quality",
    title: "Security and quality",
    text: "Vulnerabilities fixed in 4 services. 3,800+ tests still green. Zero regressions.",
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
