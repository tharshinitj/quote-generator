import ProjectCard from "../components/ProjectCard";
import SectionTitle from "../components/SectionTitle";

function ProjectsSection({ error, loading, projects }) {
  return (
    <section id="projects" className="section">
      <SectionTitle
        eyebrow="Projects"
        title="Recent work powered by the backend API"
        description="Project cards are loaded from MongoDB through Express REST APIs, making the portfolio dynamic and easy to update."
      />

      {loading ? (
        <div className="empty-state glass-card">
          <p>Loading projects from the backend...</p>
        </div>
      ) : error ? (
        <div className="empty-state glass-card error-card">
          <p>{error}</p>
        </div>
      ) : (
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProjectsSection;

