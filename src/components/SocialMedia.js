// SocialMedia.js
import React from 'react';
import './SocialMedia.css';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const SocialMedia = () => {
  return (
    <div className="social-media">
      <div className="social-icons">
        <a href="https://www.linkedin.com/in/pratyushpurohit" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <FaLinkedinIn className="social-icon" />
        </a>
        <a href="https://github.com/Pratyush-05" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <FaGithub className="social-icon" />
        </a>
        <a href="https://twitter.com/iprotweet" target="_blank" rel="noopener noreferrer" aria-label="X">
          <FaXTwitter className="social-icon" />
        </a>
      </div>
    </div>
  );
};

export default SocialMedia;
