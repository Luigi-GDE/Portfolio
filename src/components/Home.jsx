import { useCallback, useState } from "react";
import homeImage from "../assets/home.jpg";
import AboutPopup from "./AboutPopup.jsx";
import PropTypes from "prop-types";
import "../styles/home.css";

function Home({ setActiveTab }) {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const closeAbout = useCallback(() => setIsAboutOpen(false), []);

  return (
    <main className="home">
      <section className="welcome" aria-labelledby="home-title">
        <img
          src={homeImage}
          alt=""
          aria-hidden="true"
          className="welcome-image"
          fetchPriority="high"
        />
        <div className="welcome-content">
          <h1 id="home-title">Luigi Di Emidio</h1>
          <p className="welcome-description">
            I build web and native applications with interactive user-friendly interfaces. As a hobby I design and develop video games.
          </p>
          <div className="welcome-actions">
            <button
              className="button button-primary"
              type="button"
              onClick={() => setActiveTab("projects")}
            >
              View projects
            </button>
            <button
              className="button button-secondary"
              type="button"
              onClick={() => setActiveTab("skills")}
            >
              Explore skills
            </button>
          </div>
        </div>
      </section>

      <section className="home-intro page-container" aria-labelledby="intro-title">
        <div className="section-heading">
          <h2 id="intro-title">About</h2>
        </div>
        <div className="home-cards">
          <article className="home-card">
            <h3>About me</h3>
            <p>
              I enjoy building applications, creating user-friendly interfaces, and exploring
              new tools and frameworks.
            </p>
            <button
              className="text-link"
              type="button"
              onClick={() => setIsAboutOpen(true)}
            >
              Read more about me <span aria-hidden="true">→</span>
            </button>
          </article>
          <article className="home-card home-card-accent">
            <h3>Skills</h3>
            <p>
              Proficient across Python, C#, JavaScript, and Dart, with hands-on experience in React,
              Node.js, Flutter, Unity, and Godot, plus SQL and NoSQL databases.
            </p>
            <button
              className="text-link"
              type="button"
              onClick={() => setActiveTab("skills")}
            >
              Explore skills <span aria-hidden="true">→</span>
            </button>
          </article>
          <article className="home-card">
            <h3>Projects</h3>
            <p>
              Visit the project showcase for a preview of my work. More project details and links are added.
            </p>
            <button
              className="text-link"
              type="button"
              onClick={() => setActiveTab("projects")}
            >
              View projects <span aria-hidden="true">→</span>
            </button>
          </article>
        </div>
      </section>

      {isAboutOpen && <AboutPopup onClose={closeAbout} />}
    </main>
  );
}

Home.propTypes = {
  setActiveTab: PropTypes.func.isRequired,
};

export default Home;