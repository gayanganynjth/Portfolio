"use client";
// page.jsx  (Home page)
// Modern portfolio home page. Rendered inside layout.js.
// Place at: app/page.jsx   (next to app/layout.js)
import { useEffect, useState } from "react";
import Link from "next/link";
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
} from "./layout";
import { redirect } from "next/navigation";

/* ------------------------------------------------------------------ */
/*  Small building blocks                                              */
/* ------------------------------------------------------------------ */

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`h-reveal ${inView ? "h-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SectionHead({ eyebrow, title, children }) {
  return (
    <Reveal className="h-section-head">
      <div>
        <span className="h-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/*  Sections                                                           */
/* ------------------------------------------------------------------ */

function Hero() {
  const typed = useTypewriter(site.roles);
  const [greeting, setGreeting] = useState("");

  useEffect(()=> {
    setGreeting(getGreeting(new Date()));
  }, [])

  return (
    <section className="h-hero">
      {site.available && (
        <Reveal>
          <span className="h-badge">
            <span className="h-pulse" /> Open to work
          </span>
        </Reveal>
      )}

      <Reveal delay={100}>
        <p className="h-typed">
          {greeting}, I'm {site.name.split(" ")[0]} — <span className="h-gradient-text">{typed}</span>
          <span className="h-caret" />
        </p>
        <h1>{site.headline}</h1>
      </Reveal>

      <Reveal delay={200}>
        <p className="h-intro">{site.intro}</p>
      </Reveal>

      <Reveal delay={300} className="h-hero-actions">
        <button className="h-btn h-btn-primary" onClick={() => redirect("/project")}>
          View my work
        </button>
        <Link href="/about" className="h-btn h-btn-ghost">
          More about me
        </Link>
      </Reveal>

      <Reveal delay={400}>
        <div className="h-marquee">
          <div className="h-marquee-track">
            {[...site.techStack, ...site.techStack].map((tech, i) => (
              <span key={i} className="h-chip">{tech}</span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Projects() {
  const categories = getCategories(site.projects);
  const [active, setActive] = useState("All");
  const visible = filterProjects(site.projects, active);

  return (
    <section id="work" className="h-section">
      <SectionHead eyebrow="Selected work" title="Featured projects">
        <div className="h-tabs" role="tablist">
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              className={`h-tab ${active === cat ? "h-tab-active" : ""}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </SectionHead>

      <div className="h-projects" key={active}>
        {visible.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="h-section">
      <SectionHead eyebrow="What can I do"/>
      <div className="h-services">
        {site.services.map((s, i) => (
          <Reveal key={s.title} delay={i * 100}>
            <div className="h-service h-glass">
              <span className="h-service-icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p className="h-muted">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="h-section">
      <SectionHead eyebrow="How it works" title="My process" />
      <div className="h-process">
        {site.process.map((p, i) => (
          <Reveal key={p.step} delay={i * 100}>
            <div className="h-step">
              <span className="h-step-num h-gradient-text">{p.step}</span>
              <h3>{p.title}</h3>
              <p className="h-muted">{p.text}</p>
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
          <Link href="/about" className="h-btn h-btn-outline-light">About me</Link>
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
/*  Page (wrapped by RootLayout from layout.js)                        */
/* ------------------------------------------------------------------ */

export default function HomePage() {
  return (
    <main className="h-page">
      <div className="h-orb h-orb-1" />
      <div className="h-orb h-orb-2" />
      <div className="h-container">
        <Hero />
        <Services />
        <Process />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}