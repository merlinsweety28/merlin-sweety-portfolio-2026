import { ExternalLink, Github } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="section section-bordered" tabIndex={-1}>
      <div className="container">
        <h2 className="section-heading">My Projects</h2>
        <div className="projects-grid">
          {portfolioData.projects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-features-wrap">
                  <h4 className="project-label">Key Features</h4>
                  <ul className="project-features">
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="project-footer">
                <div>
                  <h4 className="project-label">Technologies Used</h4>
                  <ul className="tag-list">
                    {project.technologies.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                {(project.githubUrl || project.liveDemoUrl) && (
                  <div className="project-links">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        <Github size={15} strokeWidth={1.75} aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        <ExternalLink size={15} strokeWidth={1.75} aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
