import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './components/Home';

import './App.css';
function App() {
  return (
    <Router>
      <div className="app-container">
        {/* <Navbar /> */}
        <div className="content">
        <Routes>
          <Route exact path="/" element={<Home/>} />
          {/* <Route path="/projects" element={<Projects/>} />
          <Route path="/skills" element={<Skills/>} />
          <Route path="/contact" element={<Contact/>} /> */}
        </Routes>
        </div>

      </div>
    </Router>
  );
}

export default App;