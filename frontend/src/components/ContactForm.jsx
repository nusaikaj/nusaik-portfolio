import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Mail, LoaderCircle, CheckCircle2, AlertTriangle } from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [notice, setNotice] = useState("");

  const apiUrl = useMemo(
    () => import.meta.env.VITE_API_URL || "http://localhost:5000",
    []
  );

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("loading");
    setNotice("");

    try {
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setStatus("success");
      setNotice(data.message || "Message sent successfully.");
      setForm(initialForm);
    } catch (error) {
      setStatus("error");
      setNotice(error.message || "Unable to send message.");
    }
  }

  return (
    <motion.form
      className="contact-form glass-card"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <div className="form-heading">
        <div className="icon-badge">
          <Mail size={18} />
        </div>
        <div>
          <h3>Send me a message</h3>
          <p>I am open to internships, freelance work, and collaborations.</p>
        </div>
      </div>

      <div className="form-grid">
        <label>
          <span>Name</span>
          <input
            type="text"
            name="name"
            placeholder="Your full name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          <span>Email</span>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        <label className="full-width">
          <span>Subject</span>
          <input
            type="text"
            name="subject"
            placeholder="Reason for contacting"
            value={form.subject}
            onChange={handleChange}
            required
          />
        </label>

        <label className="full-width">
          <span>Message</span>
          <textarea
            name="message"
            placeholder="Write your message here..."
            rows="6"
            value={form.message}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <button type="submit" className="primary-button" disabled={status === "loading"}>
        {status === "loading" ? (
          <>
            <LoaderCircle size={18} className="spin" />
            Sending...
          </>
        ) : (
          "Send Message"
        )}
      </button>

      {notice ? (
        <div className={`form-notice ${status}`}>
          {status === "success" ? <CheckCircle2 size={18} /> : <AlertTriangle size={18} />}
          <span>{notice}</span>
        </div>
      ) : null}
    </motion.form>
  );
}
