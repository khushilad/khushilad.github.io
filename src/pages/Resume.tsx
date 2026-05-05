import "./Resume.css";

function Resume() {
  return (
    <section className="resume">
      <div className="resume-container">
      
        <div className="preview">
          <iframe
            src="/resume.pdf"
            title="Resume"
          />
        </div>
      </div>
    </section>
  );
}

export default Resume;