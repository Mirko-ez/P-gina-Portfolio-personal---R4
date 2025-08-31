import { motion } from "framer-motion";
import "../styles/skills.css";

export default function Skills() {
  const skills = ["React", "Node.js", "JavaScript", "CSS", "HTML", "MySQL"];

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
      className="skills-section"
    >
      <h2>Habilidades</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="skill-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            whileHover={{ scale: 1.1, y: -5, boxShadow: "0px 4px 15px rgba(0,0,0,0.2)" }}
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
