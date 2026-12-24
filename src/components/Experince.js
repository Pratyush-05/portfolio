import WorkExperience from "./WorkExperience";

const Experience = () => {
  const workExperiences = [
    {
      company: "Mastercard",
      location: "Pune, India",
      role: "Software Engineer II",
      startDate: "May 2025",
      endDate: "Present",
      // TODO: replace with 2-3 specific, measurable bullets about your Mastercard work
      responsibilities: [
        "Building and shipping full-stack features across React and TypeScript front ends and Java and Spring Boot services.",
      ],
      techStacks: ["React", "TypeScript", "Java", "Spring Boot"],
    },
    {
      company: "Accenture, India",
      location: "Pune, India",
      role: "Application Development Analyst",
      startDate: "September 2022",
      endDate: "May 2025",
      responsibilities: [
        "Knowledge Graph: designed RESTful APIs for complex queries and optimised database queries to speed up the application.",
        "Redesigned key UI components and streamlined search, cutting search time; added backend data processing and caching to reduce load times.",
        "Accenture AWS Business Group: built responsive Angular pages that let clients set up cloud infrastructure, including multi-step Reactive Forms with validation and API integration.",
        "Built an enterprise search that cancels pending requests so only the latest call is processed, plus filters, sorting and status views with Angular Material.",
      ],
      techStacks: ["Angular", "TypeScript", "REST APIs", "Node.js", "Angular Material"],
    },
    {
      company: "Accenture, India",
      location: "Bengaluru, India",
      role: "Application Development Associate",
      startDate: "June 2021",
      endDate: "August 2022",
      responsibilities: [
        "Created reusable UI components such as charts, maps and tables for data visualisation in Accenture's Angular component library.",
        "Raised code coverage with Jasmine and Karma unit tests, and refactored code flagged by SonarQube to cut complexity.",
        "Cleared TechLeap by Accenture and became eligible for fast-track promotion.",
      ],
      techStacks: ["Angular", "Jasmine", "Karma", "SonarQube"],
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
    {
      company: "DRDO",
      location: "Balasore, Odisha",
      role: "Research project: classifying airborne objects",
      startDate: "May 2019",
      endDate: "June 2019",
      responsibilities: [
        "Applied machine learning to radar data (signal strength, acceleration, altitude, velocity), partitioning trajectories with a moving window.",
        "Compared classifier models; a Decision Tree performed best at 99.69% accuracy.",
      ],
      techStacks: ["Python", "Machine Learning"],
    },
  ];

  return (
    <div>
      <p>
        I have <strong>5+ years of experience</strong> building scalable web
        applications, from front ends in{" "}
        <strong>React, TypeScript and Angular</strong> to backend services in{" "}
        <strong>Java, Spring Boot and Node.js</strong>. Lately I'm focused on AI
        engineering: putting LLM-powered features into real products. I like
        owning problems end to end and working closely with the people who use
        what I build.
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
