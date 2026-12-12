"use client";
// page.jsx
// Modern portfolio "About" page. Rendered inside layout.js.
// Place next to layout.js, e.g. app/about/page.jsx
import { useState } from "react";
import {
  profile,
  getInitials,
  getYearsOfExperience,
  formatDateRange,
  groupSkillsByCategory,
  formatNumber,
  copyToClipboard,
  useCountUp,
} from "./layout";

import {
  site,
  getGreeting,
  getCategories,
  filterProjects,
  toGradient,
  scrollToId,
  useInView,
  useTypewriter,
  useMouseGlow,
} from "../layout";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  Small building blocks                                              */
/* ------------------------------------------------------------------ */

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`reveal ${inView ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title }) {
  return (
    <Reveal className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
    </Reveal>
  );
}

function StatCard({ label, value, suffix, start }) {
  const count = useCountUp(value, start);
  return (
    <div className="stat-card glass">
      <span className="stat-value">
        {formatNumber(count)}
        <span className="accent">{suffix}</span>
      </span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

function SkillBar({ name, level, animate }) {
  return (
    <div className="skill">
      <div className="skill-top">
        <span>{name}</span>
        <span className="muted">{level}%</span>
      </div>
      <div className="skill-track">
        <div className="skill-fill" style={{ width: animate ? `${level}%` : 0 }} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Sections                                                           */
/* ------------------------------------------------------------------ */

function Hero() {
  const [glowRef, onMove] = useMouseGlow();
  const [copied, setCopied] = useState(false);
  const years = getYearsOfExperience(profile.careerStartYear);

  const handleCopy = async () => {
    if (await copyToClipboard(profile.email)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="hero glass glow" ref={glowRef} onMouseMove={onMove}>
      <Reveal className="avatar-wrap">
        <div className="avatar">
          <img src="/Dp.jpg" alt={profile.name}/>
        </div>
        {profile.available && (
          <span className="badge">
            <span className="pulse" /> Open to work
          </span>
        )}
      </Reveal>

      <div className="hero-text">
        <Reveal delay={100}>
          <span className="eyebrow">About me</span>
          <h1>
            Hi, I'm <span className="gradient-text">{profile.name}</span>
          </h1>
          <p className="role">
            {profile.role} · 📍 {profile.location}
          </p>
        </Reveal>

        <Reveal delay={200}>
          {profile.bio.map((p, i) => (
            <p key={i} className="bio">{p}</p>
          ))}
        </Reveal>

        <Reveal delay={300} className="hero-actions">
          <a href="/contact" className="btn btn-primary">Let's talk</a>
          <button onClick={handleCopy} className="btn btn-ghost">
            {copied ? "✓ Copied!" : "Copy email"}
          </button>
          <div className="socials">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Stats() {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} className="stats">
      {profile.stats.map((s) => (
        <StatCard key={s.label} {...s} start={inView} />
      ))}
    </section>
  );
}

function Skills() {
  const groups = groupSkillsByCategory(profile.skills);
  const categories = Object.keys(groups);
  const [active, setActive] = useState(categories[0]);
  const [ref, inView] = useInView();

  return (
    <section className="section">
      <SectionHeading eyebrow="Toolkit" title="Skills & technologies" />
      <div className="tabs" role="tablist">
        {categories.map((cat) => (
          <button
            key={cat}
            role="tab"
            aria-selected={active === cat}
            className={`tab ${active === cat ? "tab-active" : ""}`}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div ref={ref} className="skills-grid glass" key={active}>
        {groups[active].map((skill) => (
          <SkillBar key={skill.name} {...skill} animate={inView} />
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section">
      <SectionHeading eyebrow="Journey" title="Where I've worked" />
      <ol className="timeline">
        {profile.experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 120}>
            <li className="timeline-item">
              <span className={`dot ${!job.end ? "dot-current" : ""}`} />
              <div className="glass timeline-card">
                <div className="timeline-head">
                  <h3>{job.role}</h3>
                  <span className="company">@ {job.company}</span>
                </div>
                <span className="muted small">{formatDateRange(job.start, job.end)}</span>
                <p>{job.description}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

function Values() {
  return (
    <section className="section">
      <SectionHeading eyebrow="Principles" title="How I work" />
      <div className="values">
        {profile.values.map((v, i) => (
          <Reveal key={v.title} delay={i * 100}>
            <div className="value-card glass">
              <span className="value-icon">{v.icon}</span>
              <h3>{v.title}</h3>
              <p className="muted">{v.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <Reveal>
      <section id="contact" className="h-cta">
        <h2>Let's build something great.</h2>
        <p>Have an idea or a project in mind? I'd love to hear about it.</p>
        <div className="h-cta-actions">
          <a href={`mailto:${site.email}`} className="h-btn h-btn-light">Say hello →</a>
          <Link href="/#about" className="h-btn h-btn-outline-light">About me</Link>
        </div>
      </section>
    </Reveal>
  );
}

const currentYear = new Date().getFullYear();
function Footer() {
  return (
    <footer className="h-footer">
      <span className="h-muted">© {currentYear} {site.name}. All rights reserved.</span>
      <div className="h-footer-links">
        {site.socials.map((s) => (
          <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
        ))}
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Page (wrapped by AboutLayout from layout.js)                       */
/* ------------------------------------------------------------------ */

export default function Page() {
  return (
    <>
      <Hero />
      <Stats />
      <Values />
      <Contact/>
      <Footer/>
    </>
  );
}