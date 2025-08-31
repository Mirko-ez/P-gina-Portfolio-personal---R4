import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const menuItems = [
    { name: "Sobre mí", href: "#about" },
    { name: "Habilidades", href: "#skills" },
    { name: "Experiencia", href: "#experience" },
    { name: "Proyectos", href: "#projects" },
    { name: "Contactar", href: "#contact" }
  ];

  return (
    <header className="header">
      <div className="logo">Mi Portfolio</div>

      {/* Menú normal */}
      <nav className="nav-desktop">
        {menuItems.map((item, index) => (
          <a key={index} href={item.href} className="nav-link">
            {item.name}
          </a>
        ))}
      </nav>

      {/* Botón hamburguesa */}
      <div className="hamburger" onClick={toggleMenu}>
        <span className={menuOpen ? "bar rotate1" : "bar"}></span>
        <span className={menuOpen ? "bar fade" : "bar"}></span>
        <span className={menuOpen ? "bar rotate2" : "bar"}></span>
      </div>

      {/* Menú desplegable */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="nav-mobile"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="nav-link-mobile"
                onClick={() => setMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
