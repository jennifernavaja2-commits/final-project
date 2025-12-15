import "./Projects.css";

function Projects() {
  const projectList = [
    {
      title: "Barangay Incident Information System",
      description: "A feedback and administrative system using HTML + SQL + Bootstrap.",
    },
    {
      title: "Food Securty",
      description: "Flutter mobile app with Firebase, Provider, and real-time ordering.",
    },
    {
      title: "Nemsu Careline App",
      description: "Flutter mobile app with Supabase, Provider, and real-time ordering fishsale.",
    },
        {
      title: "Sea Urchin Detection",
      description: "Android Studio application with real-time detection to Sea Urchin.",
    },
      {
      title: "Trycle tools Detection",
      description: "Android Studio application with real-time detection to Sea Urchin.",
    },
  ];

  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>

      <div className="project-grid">
        {projectList.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
