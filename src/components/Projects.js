// components/Projects.js
import React, { useState, useEffect } from 'react';

function Projects() {
  const [currentProject, setCurrentProject] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const projects = [
    {
      id: 1,
      title: "Arduino Claw Machine",
      description: "Interactive claw machine with object detection sensors that automatically detects and retrieves items using Arduino microcontroller.",
      tags: ["Arduino", "C++", "IoT", "Sensors"],
      bgClass: "project-bg-1"
    },
    {
      id: 2,
      title: "Laundry Management System",
      description: "Full-featured web application for laundry management with real-time availability, user management, and booking confirmations.",
      tags: ["HTML5", "CSS3", "JavaScript"],
      bgClass: "project-bg-2"
    },
    {
      id: 3,
      title: "Sea Shell Classification App",
      description: "Mobile application for sea shell classification using machine learning models to identify and classify different sea shells based on their features.",
      tags: ["Kotlin", "XML", "Android"],
      bgClass: "project-bg-3"
    },
    {
      id: 4,
      title: "Procurement Chatbot Assistant",
      description: "Chatbot assistant for procurement using Python and Streamlit to interact with Snowflake database.",
      tags: ["Python", "Streamlit", "Snowflake"],
      bgClass: "project-bg-3"
    },
    {
      id: 5,
      title: "StatusFlow: Office Staff Status Tracker",
      description: "Office staff status tracker using Flutter and Supabase.",
      tags: ["Flutter", "Supabase"],
      bgClass: "project-bg-3"
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    if (!showAll) {
      const interval = setInterval(() => {
        setCurrentProject((prev) => (prev + 1) % projects.length);
      }, 5000); // 5 seconds

      return () => clearInterval(interval); // Cleanup on unmount or when showAll changes
    }
  }, [showAll, projects.length]);

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const toggleShowAll = () => {
    setShowAll(!showAll);
  };

  return (
    <section id="projects">
      <div className="section-header">
        <h2>My Projects</h2>
        <div className="underline"></div>
        <p>Explore my portfolio of innovative projects spanning web development, mobile apps, IoT, and machine learning</p>
      </div>

      {!showAll ? (
        <div className="slideshow-container">
          <div className="project-card">
            <div className={`project-preview ${projects[currentProject].bgClass}`}>
              <div className="project-overlay">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </svg>
              </div>
            </div>
            <div className="project-info">
              <h3>{projects[currentProject].title}</h3>
              <p>{projects[currentProject].description}</p>
              <div className="project-tags">
                {projects[currentProject].tags.map((tag, index) => (
                  <span key={index} className="project-tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="slideshow-controls">
            <button className="slideshow-btn prev-btn" onClick={prevProject}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            
            <div className="slideshow-indicators">
              {projects.map((_, index) => (
                <span 
                  key={index} 
                  className={`indicator ${index === currentProject ? 'active' : ''}`}
                  onClick={() => setCurrentProject(index)}
                ></span>
              ))}
            </div>

            <button className="slideshow-btn next-btn" onClick={nextProject}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </div>
      ) : (
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className={`project-preview ${project.bgClass}`}>
                <div className="project-overlay">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                  </svg>
                </div>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="project-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <button className="view-all-projects-btn" onClick={toggleShowAll}>
        {showAll ? 'Show Slideshow' : 'View All Projects'}
      </button>
    </section>
  );
}

export default Projects;
