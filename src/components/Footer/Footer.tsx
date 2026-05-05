import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineDocumentText } from "react-icons/hi";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <a
        href="https://github.com/khushilad"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
      >
        <FaGithub color="white"/>
      </a>

      <a
        href="https://linkedin.com/in/khushilad"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
      >
        <FaLinkedin color="white"/>
      </a>

      <a
        href="/resume.pdf"
        target="_blank"
        rel="noreferrer"
        aria-label="Resume"
      >
        <HiOutlineDocumentText color="white" />
      </a>
    </footer>
  );
}

export default Footer;