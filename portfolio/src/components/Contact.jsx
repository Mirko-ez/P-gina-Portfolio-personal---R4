import { useState } from "react";
import { motion } from "framer-motion";
import "../styles/contact.css";

export default function Contact() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const validate = () => {
    if (formData.name.length < 3) return "Inválido";
    if (formData.email.length < 3 || !formData.email.includes("@gmail.com")) return "Inválido";
    if (formData.message.length < 5) return "Inválido";
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      setSuccess("");
    } else {
      setError("");
      setSuccess("¡Gracias por contactarnos!");
      setFormData({ name: "", email: "", message: "" });
    }
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.8 }}
      className="contact-section"
    >
      <motion.h2 whileHover={{ scale: 1.05 }}>Contactar</motion.h2>
      <motion.button
        className="show-form-btn"
        onClick={() => setShowForm(!showForm)}
        whileHover={{ scale: 1.05 }}
      >
        Presione aquí
      </motion.button>

      {showForm && (
        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <input
            type="text"
            name="name"
            placeholder="Nombre"
            value={formData.name}
            onChange={handleChange}
            className={error && formData.name.length < 3 ? "invalid" : ""}
          />
          <input
            type="email"
            name="email"
            placeholder="Email (@gmail.com)"
            value={formData.email}
            onChange={handleChange}
            className={error && (formData.email.length < 3 || !formData.email.includes("@gmail.com")) ? "invalid" : ""}
          />
          <textarea
            name="message"
            placeholder="Tu mensaje"
            value={formData.message}
            onChange={handleChange}
            className={error && formData.message.length < 5 ? "invalid" : ""}
          ></textarea>

          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}

          <button type="submit">Enviar</button>
        </motion.form>
      )}
    </motion.section>
  );
}
