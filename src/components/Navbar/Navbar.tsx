import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
        
      <div className="nav-inner">
        <div className="logo">
          Khushi Lad
        </div>

        <div className="links">
          <NavLink to="/" className="nav-link">
            Home
          </NavLink>

          <NavLink to="/projects" className="nav-link">
            Projects
          </NavLink>

          <NavLink to="/resume" className="nav-link">
            Resume
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;