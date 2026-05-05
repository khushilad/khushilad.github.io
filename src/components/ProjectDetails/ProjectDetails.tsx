import { useParams, useNavigate } from "react-router-dom";
import projects from "../../data/projects.json";
import "./ProjectDetails.css";

function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = projects.find((p) => p.id === id);

  if (!project) return <p>Project not found</p>;

  return (
    <div className="project-page">
      
      {/* Back Button */}
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>
      
      {/* Banner Image */}
      <div className="banner">
        <img src={project.image} alt={project.title} />
      </div>

      

      {/* Title */}
      <h1>{project.title}</h1>

      {/* Short Description */}
      <p className="short">{project.short}</p>

      {/* GitHub Button */}
      <a
        className="github-link"
        href={project.github}
        target="_blank"
        rel="noreferrer"
      >
        View on GitHub →
      </a>
      {/* Live Demo Button */}
      {project.video && (
        <a
          className="video-link"
          href={project.video}
          target="_blank"
          rel="noreferrer"
        >
          Watch Demo →
        </a>
      )}

      <hr />

      {/* Detailed Sections */}
      <div className="details">

        <h2>Overview</h2>
        <p>{project.overview}</p>

        <h2>Problem</h2>
        <p>{project.problem}</p>

        <h2>Solution</h2>
        <p>{project.solution}</p>

        <h2>Features</h2>
        <ul>
          {project.features.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>

        <h2>Tech Stack</h2>
        <ul className="tech">
          {project.tech.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>

        {project.role && (
          <>
            <h2>My Role</h2>
            <p>{project.role}</p>
          </>
        )}

        {/* What I Learned */}
        {project.learned && (
          <>
            <h2>What I Learned</h2>
            <ul>
              {project.learned.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </>
        )}

        

      </div>


    </div>
  );
}

export default ProjectDetails;