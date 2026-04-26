import React from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Award,
  Brain,
  BriefcaseBusiness,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import Scene3D from "./components/Scene3D";
import SectionTitle from "./components/SectionTitle";
import ProjectCard from "./components/ProjectCard";
import SkillChip from "./components/SkillChip";
import ContactForm from "./components/ContactForm";

const profile = {
  name: "Nusaik Ahamath",
  role: "Data Science Undergraduate",
  tagline:
    "I build dark, smart, and modern digital experiences with data, code, and creativity.",
  intro:
    "I am a data science undergraduate from Sri Lanka who enjoys creating machine learning projects, dashboards, intelligent applications, and polished user experiences. My focus is turning ideas into practical systems that look modern and feel alive.",
  email: "nusaikahamathstr@gmail.com",
  phone: "+94 762629717",
  location: "Sri Lanka",
  github: "https://github.com/nusaikaj",
  kaggle: "https://www.kaggle.com/nusaikahamath",
  linkedin: "https://www.linkedin.com/in/nusaik-ahamath",
  resumePath: "/Data Engineer intern nusaik.pdf",
};

const stats = [
  { label: "Projects Built", value: "10+" },
  { label: "Core Skills", value: "12+" },
  { label: "Certifications", value: "04+" },
];

const skills = [
  "Python",
  "SQL",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "Machine Learning",
  "Data Visualization",
  "Power BI",
  "Flask",
  "React",
  "Node.js",
  "MongoDB",
  "GitHub",
  "Exploratory Data Analysis",
  "API Integration",
  "Dashboard Design",
];

const projects = [
  {
    category: "Machine Learning",
    title: "Ai_Voice-controller",
    description:
      "SARA is a Hybrid AI Assistant that supports both voice commands and text input. It can interact with the operating system, open applications and folders, browse the web, answer general questions, and provide intelligent responses using speech recognition and text-to-speech.",
    tech: ["Python", "Machine Learning"],
    live: "https://example.com",
    code: "https://github.com/nusaikaj/ai_hybrid_voice-assistant.git",
  },
  {
    category: "NLP / Classification",
    title: "Email Spam Detection System",
    description:
      "A full workflow project that cleans raw text data, transforms it into model-ready features, trains a spam classifier, and provides a simple web interface for prediction.",
    tech: ["Python", "NLTK", "Flask", "Scikit-learn"],
    live: "https://example.com",
    code: "https://github.com/nusaikaj/Email-Fraud-Detection-System.git",
  },
  {
    category: "Full Stack",
    title: "Movie Recommendation-System",
    description:
      "This project aims to build a smart recommendation system that analyzes user ratings and feedback to suggest relevant movies. It uses data science techniques such as data preprocessing, similarity measures, and machine learning models to improve recommendation accuracy.",
    tech: ["Python", "Pandas", "Scikit-learn"],
    live: "https://example.com",
    code: "https://github.com/nusaikaj/movie_recomender_sysytem.git",
  },
];

const certificates = [
  {
    title: "Web Development – University of Moratuwa",
    link: "https://drive.google.com/drive/folders/1p8hlOGIFtDowG-6pyk9PlI22JbpM-n7P?usp=drive_link",
  },
  {
    title: "Data Engineer on AWS – AWS",
    link: "https://drive.google.com/drive/folders/1cgDjeyRRfOt-WIu_NR5Ho-Lw1Jl8NxGF?usp=drive_link",
  },
  {
    title: "AI / ML Engineering – SLIIT",
    link: "https://drive.google.com/drive/folders/18xZzlPS82Hsuar6FoJA9hvDXDjYWnE0G?usp=sharing",
  },
  {
    title: "Dynamics of Information Security Management System – Alison",
    link: "https://drive.google.com/file/d/1jxTahXNr5ENkW_eeuwWf6uyD2YX7hEnn/view?usp=drive_link",
  },
];

const journey = [
  {
    title: "Sri Lanka Technology Campus",
    subtitle: "BSc (Hons) Data Science",
    description: "3.4 GPA - until this semester",
  },
  {
    title: "Sammanthurai Muslim Maha Vidyalayam (N.S)",
    subtitle: "G.C.E A/L in Technology Stream",
    description: "",
  },
];

function FadeIn({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <div className="site-noise" />

      <header className="topbar">
        <a className="brand" href="#home">
          <span className="brand-dot" />
          {profile.name}
        </a>

        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="nav-button" href={profile.resumePath} download>
          <Download size={16} />
          Resume
        </a>
      </header>

      <main>
        <section id="home" className="hero-section">
          <Scene3D />
          <div className="hero-overlay" />

          <div className="hero-grid container">
            <div className="hero-copy">
              <FadeIn>
                <div className="hero-badge">
                  <Sparkles size={16} />
                  <span>{profile.role}</span>
                </div>
              </FadeIn>

              <FadeIn delay={0.08}>
                <h1 className="hero-title">
                  Nusaik Ahamath
                  <span> Data Science Undergraduate.</span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.16}>
                <p className="hero-text">{profile.intro}</p>
              </FadeIn>

              <FadeIn delay={0.24}>
                <div className="hero-actions">
                  <a href="#projects" className="primary-button">
                    View Projects
                    <ArrowRight size={18} />
                  </a>

                  <a href="#contact" className="secondary-button">
                    Contact Me
                  </a>
                </div>
              </FadeIn>

              <FadeIn delay={0.3}>
                <div className="hero-meta">
                  <a href={`mailto:${profile.email}`}>
                    <Mail size={16} />
                    {profile.email}
                  </a>
                  <span>
                    <MapPin size={16} />
                    {profile.location}
                  </span>
                </div>
              </FadeIn>
            </div>

            <FadeIn delay={0.18}>
              <aside className="hero-panel glass-card">
                <p className="panel-tag">Profile Snapshot</p>
                <h2>{profile.name}</h2>
                <p>{profile.tagline}</p>

                <div className="stat-grid">
                  {stats.map((item) => (
                    <div className="stat-card" key={item.label}>
                      <strong>{item.value}</strong>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>

                <div className="social-row">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                  >
                    <Github size={18} />
                  </a>

                  <a
                    href={profile.kaggle}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Kaggle"
                  >
                    <span className="social-text-icon">K</span>
                  </a>

                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={18} />
                  </a>

                  <a href={`mailto:${profile.email}`} aria-label="Email">
                    <Mail size={18} />
                  </a>
                </div>
              </aside>
            </FadeIn>
          </div>
        </section>

        <section id="about" className="section container">
          <SectionTitle
            eyebrow="About Me"
            title="Data-driven thinker with a love for polished digital experiences"
            description="I enjoy combining analytics, machine learning, and modern web development to create useful and visually compelling products."
          />

          <div className="about-grid">
            <FadeIn>
              <article className="glass-card feature-card">
                <div className="icon-badge">
                  <Brain size={20} />
                </div>
                <h3>Data Science Mindset</h3>
                <p>
                  I like solving problems through data cleaning, exploration,
                  pattern finding, modeling, and visual communication.
                </p>
              </article>
            </FadeIn>

            <FadeIn delay={0.08}>
              <article className="glass-card feature-card">
                <div className="icon-badge">
                  <BriefcaseBusiness size={20} />
                </div>
                <h3>Project Oriented</h3>
                <p>
                  I build projects that strengthen both technical skill and
                  portfolio value for internships and real-world opportunities.
                </p>
              </article>
            </FadeIn>

            <FadeIn delay={0.16}>
              <article className="glass-card feature-card">
                <div className="icon-badge">
                  <GraduationCap size={20} />
                </div>
                <h3>Continuous Learner</h3>
                <p>
                  I actively learn new tools, improve problem-solving ability,
                  and grow through building, testing, and refining ideas.
                </p>
              </article>
            </FadeIn>
          </div>
        </section>

        <section id="skills" className="section container">
          <SectionTitle
            eyebrow="Skills"
            title="Core tools I use to design, analyze, build, and improve"
            description="These skills can be replaced with your exact stack later."
          />

          <div className="skills-wrap glass-card">
            {skills.map((skill, index) => (
              <SkillChip key={skill} label={skill} index={index} />
            ))}
          </div>
        </section>

        <section className="section container">
          <SectionTitle
            eyebrow="Journey"
            title="Where I am now and where I am heading"
            description="A simple timeline area that makes the portfolio feel more personal and professional."
          />

          <div className="timeline">
            {journey.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.08}>
                <article className="timeline-item glass-card">
                  <div className="timeline-dot" />
                  <div>
                    <h3>{item.title}</h3>
                    <p className="timeline-subtitle">{item.subtitle}</p>
                    {item.description ? <p>{item.description}</p> : null}
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </section>

        <section id="projects" className="section container">
          <SectionTitle
            eyebrow="Projects"
            title="Selected work that shows both technical ability and presentation quality"
            description="Replace the demo links and repository links with your real project URLs."
          />

          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        </section>

        <section className="section container">
          <SectionTitle
            eyebrow="Certificates"
            title="Courses and credentials that support my learning journey"
            description="Click any certificate to view it."
          />

          <div className="certificate-grid">
            {certificates.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.06}>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card certificate-card"
                >
                  <div className="icon-badge">
                    <Award size={18} />
                  </div>

                  <div>
                    <p>{item.title}</p>
                    <small>View Certificate</small>
                  </div>
                </a>
              </FadeIn>
            ))}
          </div>
        </section>

        <section id="contact" className="section container contact-section">
          <div className="contact-layout">
            <div className="contact-info">
              <SectionTitle
                eyebrow="Contact"
                title="Let’s build something valuable together"
                description="Use this section for internships, networking, freelance work, or project collaboration."
              />

              <div className="contact-cards">
                <div className="glass-card contact-card">
                  <Mail size={18} />
                  <div>
                    <h3>Email</h3>
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  </div>
                </div>

                <div className="glass-card contact-card">
                  <Phone size={18} />
                  <div>
                    <h3>Phone</h3>
                    <span>{profile.phone}</span>
                  </div>
                </div>

                <div className="glass-card contact-card">
                  <MapPin size={18} />
                  <div>
                    <h3>Location</h3>
                    <span>{profile.location}</span>
                  </div>
                </div>
              </div>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer container">
        <p>© 2026 {profile.name}. Built with React, 3D graphics</p>
      </footer>
    </div>
  );
}