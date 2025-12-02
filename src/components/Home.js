// components/Home.js
import React from 'react';
import profileImage from '../image/profile.jpg';

function Home() {
  return (
    <section id="home" className="home">
      <div className="home-content">
        <div className="home-text">
          <h1>Hello, I'm Joseph James L. Alferez</h1>
          <h2>Web Developer</h2>
          <p>Passionate about creating beautiful and functional web applications</p>
          <div className="home-buttons">
            <a href="#projects" className="btn primary">View Projects</a>
            <a href="#contact" className="btn secondary">Contact Me</a>
          </div>
        </div>
        <div className="home-image">
          <div className="profile-placeholder">
            <img src={profileImage} alt="Profile" className="profile-image" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
