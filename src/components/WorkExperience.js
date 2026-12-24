import React, { useState, useEffect } from 'react';
import './WorkExperience.css';

const WorkExperience = ({ company, location, role, startDate, endDate, responsibilities, techStacks }) => {
  const [expanded, setExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const MOBILE_LIMIT = 3;

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleReadMore = () => setExpanded(!expanded);

  return (
    <div className="work-experience-card">
      <div className="card-header">
        <div className="ex">
          <div className="company">{company}</div>
          <p className="role">{role}</p>
        </div>
        <div className="role-info">
          {isMobile && !expanded ? (
          null
        ) : (
          <p>{location}</p>
        )}
          <p>{`${startDate} - ${endDate}`}</p>
        </div>
      </div>
      <div className="card-content">
        <ul className="responsibilities">
          {(isMobile && !expanded ? responsibilities.slice(0, MOBILE_LIMIT) : responsibilities).map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
        {isMobile && !expanded && responsibilities.length > MOBILE_LIMIT && (
          <div className="read-more-container">
            <button className="read-more-btn" onClick={handleReadMore}>
              Read More
            </button>
          </div>
        )}
        {expanded && isMobile && (
          <div className="read-more-container">
            <button className="read-more-btn" onClick={handleReadMore}>
              Read Less
            </button>
          </div>
        )}
        <div className="tech-stacks">
          {techStacks.map((stack, index) => (
            <span key={index} className="tech-stack">
              {stack}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkExperience;