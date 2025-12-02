// components/About.js
import React from 'react';

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate full-stack developer with expertise in modern web technologies. 
              I love creating responsive, user-friendly applications that solve real-world problems.
            </p>
            <p>
              With a strong foundation in JavaScript, React, and Node.js, I bring ideas to life 
              through clean, efficient code and thoughtful design.
            </p>
          </div>
          <div className="skills">
            <h3>Skills</h3>
            <div className="skill-tags">
              <span className="skill-tag">JavaScript</span>
              <span className="skill-tag">React</span>
              <span className="skill-tag">Node.js</span>
              <span className="skill-tag">HTML/CSS</span>
              <span className="skill-tag">Git</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
