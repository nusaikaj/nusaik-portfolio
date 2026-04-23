import React from "react";
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      whileHover={{ y: -8, scale: 1.01 }}
    >
      <div className="project-glow" />
      <p className="project-tag">{project.category}</p>
      <h3>{project.title}</h3>
      <p>{project.description}</p>

      <div className="tech-list">
        {project.tech.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      <div className="project-links">
        <a href={project.live} target="_blank" rel="noreferrer">
          Live Demo <ExternalLink size={16} />
        </a>
        <a href={project.code} target="_blank" rel="noreferrer">
          Source Code <ExternalLink size={16} />
        </a>
      </div>
    </motion.article>
  );
}
