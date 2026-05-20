import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

function ProjectCard({ project }) {
  return (
    <article className="glass-card project-card">
      <div className="project-image-wrap">
        <img src={project.image} alt={project.title} className="project-image" />
      </div>
      <div className="project-content">
        <div className="project-top">
          <h3>{project.title}</h3>
          <span>{new Date(project.createdAt).getFullYear()}</span>
        </div>
        <p>{project.description}</p>
        <div className="tag-list">
          {project.technologies.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>
        <div className="project-links">
          <a href={project.githubLink} target="_blank" rel="noreferrer">
            <FaGithub />
            GitHub
          </a>
          <a href={project.liveLink} target="_blank" rel="noreferrer">
            <FaExternalLinkAlt />
            Live Demo
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;

