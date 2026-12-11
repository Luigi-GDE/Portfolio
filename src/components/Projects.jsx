import PropTypes from "prop-types";
import "../styles/projects.css";

const projects = [
  {
    id: "extreme-pomodoro-fishing",
    category: "Personal mobile game",
    title: "Extreme Pomodoro Fishing",
    summary:
      "Designed, developed, tested, and published an original mobile game, taking it from concept through to public release.",
    highlights: [
      "Developed and refined the application through testing and optimization.",
      "Independently managed tasks, identified issues, and implemented solutions.",
      "Prepared the application for public release on Google Play.",
    ],
    links: [
      {
        label: "View on Google Play",
        href: "https://play.google.com/store/apps/details?id=com.luigigde.extreme_pomodoro_fishing",
      },
    ],
  },
  {
    id: "bolt-inventory",
    category: "Toi-ohomai Level 6 project · B2B",
    title: "Bolt Inventory Management",
    summary:
      "A desktop and mobile inventory management system designed for business-to-business use. Both apps share a Supabase backend to manage and track inventory items.",
    highlights: [
      "Built companion native apps for desktop and mobile.",
      "Connected both apps to a shared Supabase backend.",
      "Developed as a Toi-ohomai Level 6 project; the apps were not publicly released.",
    ],
    links: [
      {
        label: "Desktop app source",
        href: "https://github.com/Luigi-GDE/Bolt-Inventory-Desktop",
      },
      {
        label: "Mobile app source",
        href: "https://github.com/Luigi-GDE/Bolt-Inventory-Mobile",
      },
    ],
  },
  {
    id: "space-shooter",
    category: "COMP.5204 Enterprise · Web development",
    title: "Space Shooter Game",
    summary:
      "A browser-based arcade space shooter built with HTML canvas and JavaScript for a COMP.5204 Enterprise web development course. It has been rebuilt in React and runs directly inside this portfolio.",
    highlights: [
      "Real-time canvas game loop with player controls, collision detection, and sound effects.",
      "Waves of aliens, bonus ships that grant a rapid-fire power-up, and difficulty that scales over time.",
      "Persistent high score stored in the browser.",
    ],
    links: [],
    playTab: "game",
  },
];

function Projects({ setActiveTab }) {
  return (
    <main className="projects-page page-container">
      <header className="projects-header">
        <h1>Projects</h1>
        <p>Mobile, desktop, and business software projects.</p>
      </header>
      <section className="project-list" aria-label="Selected projects">
        {projects.map((project) => (
          <article
            className="project-card"
            key={project.id}
            aria-labelledby={`project-title-${project.id}`}
          >
            <p className="project-category">{project.category}</p>
            <h2 id={`project-title-${project.id}`}>{project.title}</h2>
            <p className="project-summary">{project.summary}</p>
            <h3>Project work</h3>
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <div className="project-links">
              {project.playTab && (
                <button
                  className="project-link"
                  type="button"
                  onClick={() => setActiveTab(project.playTab)}
                >
                  Play the game <span aria-hidden="true">→</span>
                </button>
              )}              {project.links.map((link) => (
                <a
                  className="project-link"
                  href={link.href}
                  key={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

Projects.propTypes = {
  setActiveTab: PropTypes.func.isRequired,
};

export default Projects;