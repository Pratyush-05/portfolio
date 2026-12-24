import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { FaLaptopCode } from "react-icons/fa";
import "./Education.css";



const Education = () => {
  const educationData = [
    {
      institution: "College of Engineering and Technology",
      course: "B.Tech (Information Technology)",
      grades: "CGPA: 8.93/10",
      location: "Bhubaneswar, Odisha",
      time: "2017 - 2021",
      icon: <FaLaptopCode />,
    },
  ];

  return (
    <div className="education-container">
      <VerticalTimeline>
        {educationData.map((education, index) => (
          <VerticalTimelineElement
            key={index}
            className="vertical-timeline-element--education"
            date={education.time}
            iconStyle={{ background: "#570e40", color: "#fffaf2" }}
            icon={education.icon}
          >
            <h3 className="vertical-timeline-element-title">
              {education.institution}
            </h3>
            <h5 className="vertical-timeline-element-subtitle">
              {education.course}
            </h5>
            <p>{education.grades}</p>
            <p>Location: {education.location}</p>
          </VerticalTimelineElement>
        ))}
      </VerticalTimeline>
    </div>
  );
};

export default Education;
