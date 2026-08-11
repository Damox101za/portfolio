import "./Projects.css";

interface Project {
  name: string;
  description: string;
  tech: string;
  repo: string;
  live?: string;
}

const projects: Project[] = [
  {
    name: "hilton-cv",
    description: "My personal CV / portfolio site.",
    tech: "JavaScript",
    repo: "https://github.com/Damox101za/hilton-cv",
    live: "https://hilton-cv.vercel.app",
  },
  {
    name: "index_2.0",
    description:
      "Reads an Excel sheet and prints each record to its own PDF with header/footer images.",
    tech: "Java",
    repo: "https://github.com/Damox101za/index_2.0",
  },
  {
    name: "weeklogforXperien",
    description: "Weekly log tooling for Xperien.",
    tech: "Python",
    repo: "https://github.com/Damox101za/weeklogforXperien",
  },
  {
    name: "xperien_technical_support",
    description: "Tech support tooling for Xperien.",
    tech: "TypeScript",
    repo: "https://github.com/Damox101za/xperien_technical_support",
  },
  {
    name: "ApplesOnly",
    description: "Node.js web app.",
    tech: "JavaScript",
    repo: "https://github.com/Damox101za/ApplesOnly",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <h2 className="section-title">Projects</h2>

      <div className="projects__grid">
        {projects.map((project) => (
          <article key={project.name} className="project-card">
            <div className="project-card__header">
              <h3>{project.name}</h3>
              <span className="project-card__tech">{project.tech}</span>
            </div>
            <p>{project.description}</p>
            <div className="project-card__links">
              <a href={project.repo} target="_blank" rel="noreferrer">
                Repo ↗
              </a>
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer">
                  Live ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <p className="projects__more">
        <a href="https://github.com/Damox101za?tab=repositories" target="_blank" rel="noreferrer">
          View all repositories on GitHub →
        </a>
      </p>
    </section>
  );
}
