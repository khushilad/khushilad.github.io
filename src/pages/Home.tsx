import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Home.css";
import avatar from  "../assets/avatar.png"

function Home() {
  return (
    <section className="hero">
      {/* LEFT CARD */}
      <div className="hero-card">
        <img className="avatar" src={avatar} alt="Khushi Lad" />

        <h2>Khushi Lad</h2>
        <p className="role">Computer Science Graduate</p>

        <div className="socials">
          <a href="https://github.com/khushilad" target="_blank" rel="noreferrer">
            <FaGithub color="purple"/>
          </a>
          <a href="https://linkedin.com/in/khushilad" target="_blank" rel="noreferrer">
            <FaLinkedin color="0072B1" />
          </a>
        </div>
      </div>

      {/* RIGHT CONTENT */}
      <div className="hero-content">

        <h1>
          Hi, I'm Khushi!
        </h1>

        <p className="desc">
          I love a good challenge and enjoy learning new technologies by building real projects—from full-stack applications and distributed systems to mobile apps and data-driven tools. Outside of all that, you can usually find me riding my bike, bouldering, or watching a good movie.
        </p>

        <div className="buttons">
          <a href="/resume.pdf" className="btn primary">
            Resume
          </a>

          <Link to="/projects" className="btn secondary">
            View Projects
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Home;