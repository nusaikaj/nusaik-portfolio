import React from "react";
import { motion } from "motion/react";

export default function SkillChip({ label, index }) {
  return (
    <motion.span
      className="skill-chip"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.35, delay: index * 0.03 }}
      whileHover={{ y: -3 }}
    >
      {label}
    </motion.span>
  );
}
