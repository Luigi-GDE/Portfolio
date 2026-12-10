import { useEffect } from "react";
import PropTypes from "prop-types";
import "../styles/about.css";

const LINKEDIN_URL = "https://www.linkedin.com/in/luigi-di-emidio-2819b436b/";

const COMPETENCIES = [
  "Software & application development",
  "Full stack development",
  "Database management",
  "Software testing & troubleshooting",
  "Technical problem solving",
  "Team collaboration & communication",
  "Task organisation & time management",
  "Adaptability & continuous learning",
  "Relationship management & stakeholder engagement",
  "Reasoned decision-making & process improvement",
];

const TECHNICAL_SKILLS = [
  ["Programming Languages", "Python, C#, C, Delphi, JavaScript, Dart"],
  ["Web Development", "React, Node.js, Express, HTML, CSS"],
  ["Application Development", "Flutter, Unity, Godot"],
  ["Databases and Data", "SQL, MongoDB, Supabase, JSON"],
  ["Development Tools and Platforms", "Git, Figma, Linux (Ubuntu, Kali Linux)"],
  ["General Software", "Microsoft Office"],
];

function AboutPopup({ onClose }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="about-popup-overlay" onClick={onClose}>
      <div
        className="about-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-popup-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="about-popup-close"
          type="button"
          aria-label="Close"
          onClick={onClose}
        >
          ×
        </button>

        <header className="about-popup-header">
          <h3 id="about-popup-title">Luigi Gianni Di Emidio</h3>
          <p className="about-popup-subtitle">
            Entry-level IT Professional | Junior Software Developer
          </p>
          <p className="about-popup-meta">
            New Zealand Permanent Resident ·{" "}
            <a className="text-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </p>
        </header>

        <section className="about-popup-section">
          <h4>Professional Profile</h4>
          <p>
            I have recently graduated with a Bachelor of Applied Information Technology degree and
            have a practical foundation in software development, application design, and database
            management. I am experienced in developing projects both independently and as part of
            my studies. I am proficient in a range of programming languages, frameworks, and
            development tools, with a particular interest in software and full stack development.
            I am a quick learner with strong problem-solving skills, a collaborative approach, and
            the ability to understand requirements, organise tasks, and deliver work to a good
            standard. I am keen to apply my technical knowledge, continue developing my skills, and
            contribute to a team in an entry-level IT role.
          </p>
        </section>

        <section className="about-popup-section">
          <h4>Core Competencies</h4>
          <ul className="about-popup-list about-popup-columns">
            {COMPETENCIES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="about-popup-section">
          <h4>Technical Skills</h4>
          <ul className="about-popup-list">
            {TECHNICAL_SKILLS.map(([label, value]) => (
              <li key={label}>
                <strong>{label}:</strong> {value}
              </li>
            ))}
          </ul>
        </section>

        <section className="about-popup-section">
          <h4>Qualifications</h4>
          <p>
            <strong>Bachelor of Applied Information Technology (level 7)</strong>, Toi Ohomai
            Institute of Technology, Tauranga, 2026
          </p>
          <ul className="about-popup-list">
            <li>
              Developed foundational and practical knowledge across information technology,
              software development and related disciplines.
            </li>
            <li>
              Received multiple letters of commendation from Toi Ohomai Institute of Technology in
              recognition of academic achievements.
            </li>
          </ul>
        </section>

        <section className="about-popup-section">
          <h4>Personal Software Development Project</h4>
          <p>
            <strong>Extreme Pomodoro Fishing (Google Play Store)</strong> – designed, developed,
            tested and published an original mobile game, taking the project from initial concept
            through to public release.
          </p>
          <ul className="about-popup-list">
            <li>
              Worked through the stages of the software development process, including testing and
              optimisation.
            </li>
            <li>Applied programming and problem-solving skills to refine and improve the app.</li>
            <li>Managed project tasks independently, identifying issues and implementing solutions.</li>
            <li>Gained practical experience preparing and publishing an application for public use.</li>
          </ul>
        </section>

        <section className="about-popup-section">
          <h4>Background</h4>
          <p>
            Before moving into IT I worked in hands-on labouring roles in New Zealand and South
            Africa, including kiwifruit orchard maintenance and concrete product manufacturing.
            I also hold a full NZ Class 1 driver licence and a forklift (F endorsement) licence.
          </p>
        </section>

        <section className="about-popup-section">
          <h4>Personal Interests</h4>
          <p>
            Software and game development, exploring new technologies, and building personal
            software projects.
          </p>
        </section>
      </div>
    </div>
  );
}

AboutPopup.propTypes = {
  onClose: PropTypes.func.isRequired,
};

export default AboutPopup;
