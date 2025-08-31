import { motion } from "framer-motion";
import "../styles/experience.css";

export default function Experience() {
  const experiences = [
    "Desarrollador Frontend en XYZ",
    "Proyecto Fullstack con Node.js y React",
    "Mantenimiento de bases de datos MySQL"
  ];

  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }} // <-- permite repetir animación
      transition={{ duration: 0.8 }}
      className="experience-section"
    >
      <h2>Experiencia</h2>
      <ul className="experience-list">
        {experiences.map((exp, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }} // <-- repetir animación al entrar en vista
            transition={{ delay: index * 0.2, duration: 0.6 }}
            whileHover={{ scale: 1.02, color: "#007bff" }}
          >
            {exp}
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
}
