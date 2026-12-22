import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Github,
  Linkedin,
  Twitter,
  Award,
  Mail,
  Download,
  ExternalLink,
  Sun,
  Moon,
  MapPin,
  Briefcase,
  GraduationCap,
  Code2,
  Server,
  Layers,
  Cpu,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import Aurora from "./components/reactbits/Aurora.jsx";
import SpotlightCard from "./components/reactbits/SpotlightCard.jsx";
import ShinyText from "./components/reactbits/ShinyText.jsx";
import BlurText from "./components/reactbits/BlurText.jsx";
import Magnet from "./components/reactbits/Magnet.jsx";
import TiltedCard from "./components/reactbits/TiltedCard.jsx";

import { resume } from "./data/resume.js";
import { projects } from "./data/projects.js";

const THEME_KEY = "portfolio-theme";

function SocialIcon({ name, size = 16 }) {
  switch (name) {
    case "github":
      return <Github size={size} />;
    case "linkedin":
      return <Linkedin size={size} />;
    case "twitter":
      return <Twitter size={size} />;
    case "badge":
    default:
      return <Award size={size} />;
  }
}

function SkillIcon({ name, size = 18 }) {
  switch (name) {
    case "server":
      return <Server size={size} />;
    case "layers":
      return <Layers size={size} />;
    case "code":
    default:
      return <Code2 size={size} />;
  }
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || "dark");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const reveal = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
      <Aurora />

      <header className="site-header">
        <nav className="nav container">
          <a href="#top" className="brand">
            <Sparkles size={16} className="brand-icon" />
            <span>{resume.shortName}</span>
          </a>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#badges">Badges</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#skills">Skills</a></li>
          </ul>
          <div className="nav-actions">
            <button onClick={toggleTheme} className="icon-btn" aria-label="Toggle theme">
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <Magnet strength={0.2}>
              <a href={resume.resumePdf} className="btn btn-primary btn-sm" download>
                <Download size={15} />
                <span>Resume</span>
              </a>
            </Magnet>
          </div>
        </nav>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero container">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="status-pill">
                <span className="pulse-dot" />
                <MapPin size={13} />
                <span>{resume.location}</span>
              </div>

              <h1 className="hero-title">
                <BlurText text="Hi, I'm" delay={0.05} />
                <ShinyText text={resume.name} className="gradient-text" />
              </h1>

              <p className="subtitle">{resume.title}</p>
              <p className="summary">{resume.summary}</p>

              <div className="hero-cta">
                <Magnet strength={0.22}>
                  <a href="#projects" className="btn btn-primary">
                    <span>Explore Projects</span>
                    <ArrowRight size={16} />
                  </a>
                </Magnet>
                <a href="#contact" className="btn btn-secondary">
                  <Mail size={16} />
                  <span>Get in Touch</span>
                </a>
              </div>

              <div className="social-links">
                {resume.social.map((s) => (
                  <a
                    key={s.label}
                    className="social-pill"
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <SocialIcon name={s.icon} size={14} />
                    <span>{s.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="hero-visual">
              <TiltedCard maxTilt={12}>
                <div className="avatar-ring">
                  <img
                    src={resume.profileImage}
                    alt={`${resume.name} profile`}
                    className="avatar-img"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              </TiltedCard>
              <div className="floating-chip chip-1">
                <Cpu size={14} />
                <span>LLM Clusters</span>
              </div>
              <div className="floating-chip chip-2">
                <Sparkles size={14} />
                <span>Multi-Agent AI</span>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <motion.section id="about" className="section container" {...reveal}>
          <div className="section-heading">
            <span className="section-kicker">01 // Profile</span>
            <h2>About</h2>
          </div>
          <SpotlightCard>
            <p className="about-copy">{resume.about}</p>
          </SpotlightCard>
        </motion.section>

        {/* BADGES */}
        <motion.section id="badges" className="section container" {...reveal}>
          <div className="section-heading">
            <span className="section-kicker">02 // Recognition</span>
            <h2>Google Developer Badges</h2>
            <a
              href="https://g.dev/madhumankatha"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              View live profile on g.dev/madhumankatha <ExternalLink size={13} />
            </a>
          </div>
          <div className="badges-grid">
            {resume.badges.map((b) => (
              <SpotlightCard
                key={b.title}
                as="a"
                href={b.url}
                target="_blank"
                rel="noopener noreferrer"
                className="badge-card-link"
              >
                <div className="badge-card">
                  <img src={b.image} alt={b.title} className="badge-img" />
                  <div>
                    <h3 className="badge-title">{b.title}</h3>
                    <div className="badge-issuer">{b.issuer}</div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </motion.section>

        {/* EXPERIENCE */}
        <motion.section id="experience" className="section container" {...reveal}>
          <div className="section-heading">
            <span className="section-kicker">03 // Career</span>
            <h2>Experience</h2>
          </div>
          <div className="timeline">
            {resume.experience.map((job) => (
              <SpotlightCard key={`${job.company}-${job.role}`}>
                <div className="card-header">
                  <h3 className="card-title inline-title">
                    <Briefcase size={16} />
                    <span>{job.role} &middot; {job.company}</span>
                  </h3>
                  <span className="card-meta">{job.period}</span>
                </div>
                <div className="card-meta">{job.location}</div>
                <ul className="card-list">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </SpotlightCard>
            ))}
          </div>
        </motion.section>

        {/* PROJECTS */}
        <motion.section id="projects" className="section container" {...reveal}>
          <div className="section-heading">
            <span className="section-kicker">04 // Work</span>
            <h2>Featured Projects</h2>
          </div>
          <div className="grid">
            {projects.map((p) => (
              <SpotlightCard key={p.title}>
                <h3 className="card-title">{p.title}</h3>
                <p className="card-desc">{p.description}</p>
                <div className="tags">
                  {p.tech.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  {p.repo && (
                    <a href={p.repo} target="_blank" rel="noopener noreferrer">
                      <Github size={14} /> Source Code
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </motion.section>

        {/* SKILLS */}
        <motion.section id="skills" className="section container" {...reveal}>
          <div className="section-heading">
            <span className="section-kicker">05 // Stack</span>
            <h2>Skills</h2>
          </div>
          <div className="skills-grid">
            {resume.skills.map((group) => (
              <SpotlightCard key={group.category}>
                <h3 className="card-title inline-title">
                  <SkillIcon name={group.icon} />
                  <span>{group.category}</span>
                </h3>
                <div className="tags">
                  {group.items.map((item) => (
                    <span key={item} className="tag">{item}</span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </motion.section>

        {/* EDUCATION */}
        <motion.section id="education" className="section container" {...reveal}>
          <div className="section-heading">
            <span className="section-kicker">06 // Academics</span>
            <h2>Education</h2>
          </div>
          <div className="timeline">
            {resume.education.map((edu) => (
              <SpotlightCard key={edu.degree}>
                <div className="card-header">
                  <h3 className="card-title inline-title">
                    <GraduationCap size={17} />
                    <span>{edu.degree}</span>
                  </h3>
                  <span className="card-meta">{edu.period}</span>
                </div>
                <div className="card-meta">{edu.institution}</div>
              </SpotlightCard>
            ))}
          </div>
        </motion.section>

        {/* CONTACT */}
        <motion.section id="contact" className="section container" {...reveal}>
          <div className="section-heading">
            <span className="section-kicker">07 // Connect</span>
            <h2>Get in Touch</h2>
          </div>
          <SpotlightCard>
            <p className="about-copy" style={{ marginBottom: "1.25rem" }}>
              Interested in collaborating, discussing AI infrastructure, or just saying hello? Drop an email or connect on any platform below.
            </p>
            <div className="hero-cta">
              <Magnet strength={0.2}>
                <a href={`mailto:${resume.email}`} className="btn btn-primary">
                  <Mail size={16} /> {resume.email}
                </a>
              </Magnet>
              <a
                href="https://www.linkedin.com/in/mahendra-t-bit/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
              <a
                href="https://github.com/madhumankatha/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Github size={16} /> GitHub
              </a>
            </div>
          </SpotlightCard>
        </motion.section>
      </main>

      <footer className="site-footer container">
        <p>
          &copy; {new Date().getFullYear()} {resume.name} &middot; Built with React &amp; React Bits-style components &middot; Deployed on GitHub Pages
        </p>
      </footer>
    </>
  );
}
