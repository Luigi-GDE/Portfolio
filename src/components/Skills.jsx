import {
  siC,
  siCss,
  siDart,
  siDelphi,
  siExpress,
  siFigma,
  siFlutter,
  siGit,
  siGodotengine,
  siHtml5,
  siJavascript,
  siJson,
  siKalilinux,
  siLinux,
  siMongodb,
  siNodedotjs,
  siPython,
  siReact,
  siSupabase,
  siUbuntu,
  siUnity,
} from "simple-icons";
import "../styles/skills.css";

const skillGroups = [
  {
    name: "Programming Languages",
    skills: [
      { name: "Python", icon: siPython },
      { name: "C#", mark: "C#" },
      { name: "C", icon: siC },
      { name: "Delphi", icon: siDelphi },
      { name: "JavaScript", icon: siJavascript },
      { name: "Dart", icon: siDart },
    ],
  },
  {
    name: "Web Development",
    skills: [
      { name: "React", icon: siReact },
      { name: "Node.js", icon: siNodedotjs },
      { name: "Express", icon: siExpress },
      { name: "HTML", icon: siHtml5 },
      { name: "CSS", icon: siCss },
    ],
  },
  {
    name: "Application Development",
    skills: [
      { name: "Flutter", icon: siFlutter },
      { name: "Unity", icon: siUnity },
      { name: "Godot", icon: siGodotengine },
    ],
  },
  {
    name: "Databases and Data",
    skills: [
      { name: "SQL", mark: "SQL" },
      { name: "MongoDB", icon: siMongodb },
      { name: "Supabase", icon: siSupabase },
      { name: "JSON", icon: siJson },
    ],
  },
  {
    name: "Development Tools and Platforms",
    skills: [
      { name: "Git", icon: siGit },
      { name: "Figma", icon: siFigma },
      {
        name: "Linux",
        icon: siLinux,
        detail: "Ubuntu · Kali Linux",
        detailIcons: [siUbuntu, siKalilinux],
      },
    ],
  },
  {
    name: "General Software",
    skills: [{ name: "Microsoft Office", mark: "Office" }],
  },
];

function Skills() {
  return (
    <main className="skills-page">
      <header className="skills-header">
        <h1>Technical Skills</h1>
      </header>
      {skillGroups.map((group) => (
        <section className="skill-group" key={group.name}>
          <h2>{group.name}</h2>
          <div className="skills-grid">
            {group.skills.map((skill) => (
              <article className="skill-card" key={skill.name}>
                <span className="skill-mark" aria-hidden="true">
                  {skill.icon ? (
                    <svg
                      className="skill-icon"
                      viewBox="0 0 24 24"
                      style={{ color: `#${skill.icon.hex}` }}
                    >
                      <path d={skill.icon.path} />
                    </svg>
                  ) : (
                    skill.mark
                  )}
                  {skill.detailIcons && (
                    <span className="skill-detail-icons">
                      {skill.detailIcons.map((icon) => (
                        <svg
                          key={icon.slug}
                          viewBox="0 0 24 24"
                          style={{ color: `#${icon.hex}` }}
                        >
                          <path d={icon.path} />
                        </svg>
                      ))}
                    </span>
                  )}
                </span>
                <div className="skill-label">
                  <h3>{skill.name}</h3>
                  {skill.detail && <p>{skill.detail}</p>}
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}

export default Skills;