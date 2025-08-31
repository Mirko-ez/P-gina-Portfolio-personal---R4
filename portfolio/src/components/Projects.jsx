import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      title: "Portfolio Personal",
      description: "SPA en React, responsive y dinámico.",
      link: "https://github.com/Mirko-ez/P-gina-Portfolio-personal---R4"
    },
    {
      title: "Formulario de Usuario",
      description: "CRUD con Node.js y Firebase.",
      link: "https://github.com/Mirko-ez/API-1-intro---R3.git"
    },
    {
      title: "Juego Ahorcado",
      description: "Juego interactivo con ranking en MySQL.",
      link: "https://github.com/Mirko-ez/Bases-de-Datos---Ahorcado---JS7.git"
    }
  ];

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.8 }}
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.8 }}
      >
        Proyectos
      </motion.h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="project-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: index * 0.2, duration: 0.8 }}
            whileHover={{ scale: 1.05 }}
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              Ver proyecto
            </a>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
