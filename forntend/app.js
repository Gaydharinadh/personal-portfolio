import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Replace with your live Render backend URL after deployment
  const BACKEND_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  useEffect(() => {
    fetch(`${BACKEND_URL}/api/projects`)
      .then((res) => res.json())
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching projects:", err);
        setLoading(false);
      });
  }, [BACKEND_URL]);

  return (
    <div className="portfolio">
      <header className="hero">
        <h1>My Personal Portfolio</h1>
        <p>Welcome to my full-stack showcase.</p>
      </header>

      <section className="projects-section">
        <h2>My Projects</h2>
        {loading ? (
          <p>Loading projects...</p>
        ) : (
          <div className="project-grid">
            {projects.map((project) => (
              <div key={project._id} className="project-card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tag">{tech}</span>
                  ))}
                </div>
                <a href={project.link} target="_blank" rel="noreferrer" className="btn">
                  View Project
                </a>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default App;