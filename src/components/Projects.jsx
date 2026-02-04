
const projects = [
  {
    ep: "EP 01",
    title: "YouTube Clone",
    tech: "HTML • CSS",
    desc: "Responsive UI replicating YouTube layout using Flexbox and Grid.",
  },
  {
    ep: "EP 02",
    title: "Bug Tracking Application",
    tech: "Java • Spring Boot • REST APIs",
    desc: "User registration, application management, and real-time bug tracking.",
  },
  {
    ep: "EP 03",
    title: "Amazon Clone",
    tech: "HTML • CSS • JavaScript",
    desc: "E-commerce UI with cart, checkout, and dynamic pricing.",
  }
];

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <h2 className="section-title">Featured Projects</h2>
      <div className="project-grid">
        {projects.map((p, i) => (
          <div className="project-card" key={i}>
            <span className="episode">{p.ep}</span>
            <h3>{p.title}</h3>
            <p>{p.tech}</p>
            <p style={{ color: "#aaa", marginTop: "10px" }}>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
