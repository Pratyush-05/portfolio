// Contact.js
import React from 'react';
import './Contact.css';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
  return (
    <div className="contact">
      <p>
        <FaPhoneAlt className="contact-icon" />
        <a href="tel:+919937392096">+91 9937392096</a>
      </p>
      <p>
        <FaEnvelope className="contact-icon" />
        <a href="mailto:purohit.pratyush05@gmail.com">purohit.pratyush05@gmail.com</a>
      </p>
      <p>
        <FaMapMarkerAlt className="contact-icon" /> Pune, India
      </p>
    </div>
  );
};

export default Contact;