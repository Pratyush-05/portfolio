import WorkExperience from "./WorkExperience";

const Experience = () => {
  const workExperiences = [
    {
      company: "Mastercard",
      location: "Pune, India",
      role: "Software Engineer II, Operational Reports",
      startDate: "May 2025",
      endDate: "Present",
      responsibilities: [
        "Improved application performance by 30% by migrating legacy reporting systems to a modern Operational Reports platform.",
        "Delivered full-stack features in React, TypeScript, Java, Spring Boot and Oracle SQL for report discovery, user access management, customer entitlements and multi-entity reporting.",
        "Designed a React micro-frontend architecture (Module Federation) so an AI-powered chatbot ships independently inside the reporting app across test, pre-production and production.",
        "Cut complex debugging time by 70 to 75% with AI-assisted root-cause analysis workflows built on GitHub Copilot and MCP.",
        "Built an LLM root-cause agent on Claude that investigates incidents through read-only Splunk, Jenkins and Bitbucket MCP tools and returns structured findings with confidence labels.",
        "Built a zero-dependency Node.js MCP server (11 tools) over 30+ repositories that traces code to PRs and Jira, maps cross-service impact and serves each repo's context to AI agents.",
        "Started Context as Code, a team program that keeps AI-readable docs (API contracts, design decisions) in each repo, drafted by an LLM pipeline and kept current by a Jenkins PR check.",
        "Built a deployment-intelligence portal solo (React 19, Spring Boot 4, Java 21, 100+ REST endpoints) that proves the exact commit running for 24 services across 4 environments, with release-readiness checks and Go/No-go verdicts.",
        "Remediated open-source vulnerabilities in 4 services with zero regressions (3,800+ tests passing).",
      ],
      techStacks: ["React", "TypeScript", "Java", "Spring Boot", "Oracle", "MCP", "Claude", "Jenkins", "Kubernetes", "Splunk"],
    },
    {
      company: "Accenture",
      location: "Pune, India",
      role: "Application Development Analyst (promoted from Associate, 2022)",
      startDate: "June 2021",
      endDate: "May 2025",
      responsibilities: [
        "Reduced search time from 7 seconds to 3 seconds by redesigning search and optimising database queries.",
        "Raised user engagement and satisfaction by 25% by redesigning key UI components with instant search, filters and sorting.",
        "Cut client infrastructure deployment time by 40% with Angular reactive-form pages for an AWS cloud-setup web app.",
        "Built reusable Angular chart, map and table components for an Accenture UI library, with Jasmine and Karma unit tests.",
      ],
      techStacks: ["Angular", "TypeScript", "Angular Material", "REST APIs", "Jasmine", "Karma"],
    },
    {
      company: "Auxentios Technologies",
      location: "Bhubaneswar, Odisha",
      role: "Front-end Intern",
      startDate: "January 2021",
      endDate: "April 2021",
      responsibilities: [
        "Built the company's front-end application in React, turning UX and business requirements into UI.",
        "Worked with the backend team to define JSON schemas and integrate APIs with the UI.",
      ],
      techStacks: ["React", "Jest", "Tailwind CSS"],
    },
  ];

  return (
    <div>
      <p>
        I'm a full-stack engineer with <strong>5+ years of experience</strong>,
        now at <strong>Mastercard</strong> on a global payments reporting
        platform with 18,000+ users. I build product features in{" "}
        <strong>React, TypeScript, Java and Spring Boot</strong>, and the{" "}
        <strong>AI engineering</strong> tools around them: MCP servers, LLM
        agents and context pipelines that cut complex debugging time by 70 to
        75%.
      </p>

      <p>
        I co-founded{" "}
        <strong>
          <a href="https://www.instagram.com/the.odd.ball_/" target="_blank" rel="noopener noreferrer">The Oddball</a>
        </strong>
        , indulging my passion for research and infographics. This platform
        explores important issues, presenting information through visually
        compelling, opinion-driven infographics sparking thought-provoking
        conversations.
      </p>
      <p>
        When I'm not coding or researching, I'm reading, playing competitive
        badminton or following the markets.
      </p>
      {workExperiences.map((experience, index) => (
        <WorkExperience
          key={index}
          company={experience.company}
          location={experience.location}
          role={experience.role}
          startDate={experience.startDate}
          endDate={experience.endDate}
          responsibilities={experience.responsibilities}
          techStacks={experience.techStacks}
        />
      ))}
    </div>
  );
};

export default Experience;
