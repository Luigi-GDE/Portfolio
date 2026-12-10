import homeImage from "../assets/home.jpg";
import PropTypes from "prop-types";
import "../styles/home.css";

function Home({ setActiveTab }) {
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
            I build web applications and enjoy creating interactive, user-friendly interfaces.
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
              I enjoy building web applications, creating user-friendly interfaces, and exploring
              new tools and frameworks.
            </p>
            <button
              className="text-link"
              type="button"
              onClick={() => setActiveTab("skills")}
            >
              Browse my skills <span aria-hidden="true">→</span>
            </button>
          </article>
          <article className="home-card home-card-accent">
            <h3>Projects</h3>
            <p>
              Visit the project showcase for updates as project details and links are added.
            </p>
            <button
              className="text-link"
              type="button"
              onClick={() => setActiveTab("projects")}
            >
              View projects <span aria-hidden="true">→</span>
            </button>
          </article>
          <article className="home-card">
            <h3>Contact</h3>
            <p>Open to discussing projects, collaborations, and opportunities.</p>
            <a className="text-link" href="mailto:luigigdiemidio@gmail.com">
              Get in touch <span aria-hidden="true">→</span>
            </a>
          </article>
        </div>
      </section>
    </main>
  );
}

Home.propTypes = {
  setActiveTab: PropTypes.func.isRequired,
};

export default Home;