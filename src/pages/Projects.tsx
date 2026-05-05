import ProjectCard from "../components/ProjectCard/ProjectCard";
import projectsData from "../data/projects.json";
import "./Projects.css";

const projects = projectsData;

function Projects() {
  return (
    <div className="projects-page">
    <h2>Take a look at a few of my projects! They span a variety of technologies and challenges.</h2>
    <section className="projects-grid">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </section>
    </div>
    
  );
}

export default Projects;