import "./ProjectCard.css";
import { Link } from "react-router-dom";



function ProjectCard({ project }: { project: any }) {
  return (
    <div className="project-card">

      <div className="image-wrapper">
        {project.image && (
        <img
          src={project.image}
          alt={project.title}
          className="project-image"
        />
        )}
    
      </div>
      
      <h3>{project.title}</h3>

      <p className="short">{project.short}</p>

      <p className="details">{project.details}</p>

      <div className="tech">
        {project.tech.map((t: string) => (
          <span key={t}>{t}</span>
        ))}
      </div>

      <Link to={`/projects/${project.id}`}>
        View Project →
      </Link>
    </div>
  );
}

export default ProjectCard;