import { motion } from "framer-motion";
import miFoto from "../assets/mi-foto.jpg"; // asegurate de tener la foto aquí
import "../styles/about.css";

export default function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.8 }}
      className="about-section"
    >
      <motion.img
        src={miFoto}
        alt="Mi Foto"
        className="about-photo"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: false }}
        transition={{ type: "spring", stiffness: 120, duration: 0.8 }}
        whileHover={{ scale: 1.1 }}
      />
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.8 }}
      >
        Sobre mí
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        Soy Mirko Ferraiolo, desarrollador web con experiencia en React, Node.js y bases de datos.
        Me apasiona crear proyectos dinámicos y responsive, aplicando buenas prácticas y animaciones.
      </motion.p>
    </motion.section>
  );
}
