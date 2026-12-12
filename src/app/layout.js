"use client";
// layout.js  (Home / root layout)
// Root layout for the site: <html>, <body>, navbar, global styles,
// plus the data, helpers and hooks used by page.jsx.
// Place at: app/layout.js   (with the home page at app/page.jsx)
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/* ------------------------------------------------------------------ */
/*  Site data – edit this to make the site yours                       */
/* ------------------------------------------------------------------ */
export const site = {
  name: "Gayanga Silva",
  logo: "GS",
  email: "gayangansilva@gmail.com",
  available: true,
  headline: "Undergraduate who loves turning ideas into working code.",
  intro:
    "Full-stack developer and IT-Enthusiast bring fresh energy, problem-solving, and clean code to real worls projects.",
  roles: ["Full-Stack Developer", "IT-Enthusiast", "React & Next.js Developer", "Problem Solver"],
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/project" },
    { label: "Skills", href: "/skills" },
    { label: "Experience", href: "/experience" },
    { label: "Contact", href: "/contact" },
  ],
  techStack: ["React", "Next.js", "Node.js", "Laravel", "Tailwind", "MySql", "Figma", "Linux"],
  projects: [
    {
      title: "Nimbus Dashboard",
      category: "Web App",
      description: "Analytics dashboard for a SaaS platform with real-time charts and team workspaces.",
      tags: ["Next.js", "TypeScript", "Postgres"],
      gradient: ["#8b5cf6", "#22d3ee"],
      link: "#",
    },
    {
      title: "Lumen Mobile",
      category: "Mobile",
      description: "A habit-tracking app with streaks, reminders and a calm, minimal interface.",
      tags: ["React Native", "Expo"],
      gradient: ["#f472b6", "#fb923c"],
      link: "#",
    },
    {
      title: "Brightwave Brand",
      category: "Design",
      description: "Complete brand identity and design system for a creative studio.",
      tags: ["Figma", "Design System"],
      gradient: ["#34d399", "#3b82f6"],
      link: "#",
    },
    {
      title: "Shopfront API",
      category: "Web App",
      description: "Headless e-commerce API powering three storefronts and 50k monthly orders.",
      tags: ["Node.js", "GraphQL"],
      gradient: ["#facc15", "#f97316"],
      link: "#",
    },
  ],
  services: [
    { icon: "💻", title: "Web Development", text: "Fast, scalable web apps built with React, Next.js and Node." },
    { icon: "🎨", title: "Bug Fixing", text: "Quick and reliable bug fixes to improve application performance, stability, and user experience." },
    { icon: "📱", title: "Mobile App Development", text: "Scalable, feature-rich mobile applications." },
    { icon: "🚀", title: "Performance", text: "Audits and fixes that make slow sites feel instant." },
  ],
  process: [
    { step: "01", title: "Discover", text: "We talk goals, users and constraints." },
    { step: "02", title: "Design", text: "Wireframes and visuals you can click through." },
    { step: "03", title: "Build", text: "Clean code, shipped in small reviewed steps." },
    { step: "04", title: "Launch", text: "Deploy, measure and keep improving." },
  ],
  socials: [
    { label: "GitHub", url: "https://github.com/gayanganynjth" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/gayanga-nayanajith-4841022a5/" },
  ],
};

/* ------------------------------------------------------------------ */
/*  Pure helpers                                                       */
/* ------------------------------------------------------------------ */

/** Returns "Good morning" / "Good afternoon" / "Good evening". */
export function getGreeting(date = new Date()) {
  const h = date.getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

/** ["All", "Web App", "Mobile", ...] from the project list. */
export function getCategories(projects = []) {
  return ["All", ...new Set(projects.map((p) => p.category))];
}

/** Filters projects by category ("All" returns everything). */
export function filterProjects(projects = [], category = "All") {
  return category === "All" ? projects : projects.filter((p) => p.category === category);
}

/** Builds a CSS gradient string from a [from, to] pair. */
export function toGradient([from, to], angle = 135) {
  return `linear-gradient(${angle}deg, ${from}, ${to})`;
}

/** Smooth-scrolls to an element id. */
export function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** True when the nav link matches the current path. */
export function isActivePath(pathname, href) {
  if (href.includes("#")) return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/* ------------------------------------------------------------------ */
/*  Hooks                                                              */
/* ------------------------------------------------------------------ */

/** Returns [ref, inView]; inView flips true once the element is visible. */
export function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || inView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [inView, threshold]);

  return [ref, inView];
}

/** Types and deletes each word in a loop. */
export function useTypewriter(words, { typeSpeed = 80, deleteSpeed = 40, pause = 1600 } = {}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let delay = deleting ? deleteSpeed : typeSpeed;

    if (!deleting && text === word) delay = pause;

    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

/** True once the page has scrolled past `offset` pixels. */
export function useScrolled(offset = 20) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);
  return scrolled;
}

/** Tracks the mouse inside an element and sets --mx / --my for glow effects. */
export function useMouseGlow() {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };
  return [ref, onMove];
}

/* ------------------------------------------------------------------ */
/*  Navbar                                                             */
/* ------------------------------------------------------------------ */

function Navbar() {
  const pathname = usePathname();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`h-nav ${scrolled ? "h-nav-scrolled" : ""}`}>
      <div className="h-nav-inner">
        <Link href="/" className="h-logo">
          <span className="h-logo-mark">{site.logo}</span>
          <span className="h-logo-name">{site.name}</span>
        </Link>

        <nav className={`h-nav-links ${open ? "h-nav-open" : ""}`}>
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`h-nav-link ${isActivePath(pathname, item.href) ? "h-nav-active" : ""}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a href={`mailto:${site.email}`} className="h-btn h-btn-primary h-nav-cta">
            Hire me
          </a>
        </nav>

        <button
          className={`h-burger ${open ? "h-burger-open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  Root layout                                                        */
/* ------------------------------------------------------------------ */

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>{`${site.name} — Portfolio`}</title>
        <meta name="description" content={site.intro} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="h-body">
        <style>{styles}</style>
        <Navbar />
        {children}
      </body>
    </html>
  );
}

/* ------------------------------------------------------------------ */
/*  Styles (prefixed with h- so they don't clash with the About page)  */
/* ------------------------------------------------------------------ */

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

:root {
  --h-bg: #0a0b14;
  --h-surface: rgba(255,255,255,0.04);
  --h-border: rgba(255,255,255,0.08);
  --h-text: #eef0f8;
  --h-muted: #9097b1;
  --h-accent: #8b5cf6;
  --h-accent-2: #22d3ee;
  --h-radius: 20px;
}
html { scroll-behavior: smooth; }
.h-body { margin: 0; background: var(--h-bg); color: var(--h-text); font-family: 'Plus Jakarta Sans', system-ui, sans-serif; line-height: 1.6; -webkit-font-smoothing: antialiased; }
.h-body *, .h-body *::before, .h-body *::after { box-sizing: border-box; }

/* Shared utilities */
.h-glass { background: var(--h-surface); border: 1px solid var(--h-border); border-radius: var(--h-radius); backdrop-filter: blur(16px); }
.h-muted { color: var(--h-muted); }
.h-gradient-text { background: linear-gradient(90deg, var(--h-accent), var(--h-accent-2)); -webkit-background-clip: text; background-clip: text; color: transparent; }
.h-eyebrow { display: inline-block; font-size: .75rem; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: var(--h-accent-2); margin-bottom: 10px; }

.h-btn { font: inherit; font-weight: 600; font-size: .95rem; padding: 12px 22px; border-radius: 12px; cursor: pointer; text-decoration: none; border: 1px solid transparent; display: inline-flex; align-items: center; gap: 8px; transition: transform .2s, box-shadow .2s, background .2s; }
.h-btn:hover { transform: translateY(-2px); }
.h-btn-primary { background: linear-gradient(90deg, var(--h-accent), #6d28d9); color: #fff; box-shadow: 0 10px 30px -10px rgba(139,92,246,.7); }
.h-btn-ghost { background: transparent; color: var(--h-text); border-color: var(--h-border); }
.h-btn-ghost:hover { background: var(--h-surface); }
.h-btn-light { background: #fff; color: #111; }

/* Navbar */
.h-nav { position: sticky; top: 0; z-index: 50; transition: background .3s, border-color .3s; border-bottom: 1px solid transparent; }
.h-nav-scrolled { background: rgba(10,11,20,.75); backdrop-filter: blur(16px); border-bottom-color: var(--h-border); }
.h-nav-inner { max-width: 1120px; margin: 0 auto; padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; }
.h-logo { display: flex; align-items: center; gap: 10px; text-decoration: none; color: var(--h-text); font-weight: 700; }
.h-logo-mark { width: 38px; height: 38px; border-radius: 11px; display: grid; place-items: center; font-size: .85rem; font-weight: 800; background: linear-gradient(135deg, var(--h-accent), var(--h-accent-2)); }
.h-nav-links { display: flex; align-items: center; gap: 6px; }
.h-nav-link { color: var(--h-muted); text-decoration: none; font-weight: 500; font-size: .95rem; padding: 8px 14px; border-radius: 10px; transition: color .2s, background .2s; }
.h-nav-link:hover { color: var(--h-text); background: var(--h-surface); }
.h-nav-active { color: var(--h-text); background: var(--h-surface); }
.h-nav-cta { margin-left: 8px; padding: 9px 18px; }
.h-burger { display: none; background: none; border: 0; cursor: pointer; padding: 8px; flex-direction: column; gap: 5px; }
.h-burger span { width: 22px; height: 2px; background: var(--h-text); border-radius: 2px; transition: transform .3s, opacity .3s; }
.h-burger-open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.h-burger-open span:nth-child(2) { opacity: 0; }
.h-burger-open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* Page shell */
.h-page { position: relative; overflow: hidden; min-height: 100vh; }
.h-orb { position: absolute; border-radius: 50%; filter: blur(120px); pointer-events: none; }
.h-orb-1 { width: 560px; height: 560px; background: var(--h-accent); opacity: .3; top: -220px; right: -160px; }
.h-orb-2 { width: 460px; height: 460px; background: var(--h-accent-2); opacity: .15; top: 55%; left: -220px; }
.h-container { position: relative; z-index: 1; max-width: 1120px; margin: 0 auto; padding: 32px 16px; display: flex; flex-direction: column; gap: 112px; }

/* Reveal */
.h-reveal { opacity: 0; transform: translateY(28px); transition: opacity .7s ease, transform .7s cubic-bezier(.2,.7,.2,1); }
.h-reveal.h-visible { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .h-reveal { opacity: 1; transform: none; transition: none; } }

/* Hero */
.h-hero { min-height: calc(100vh - 140px); display: flex; flex-direction: column; justify-content: center; gap: 28px; padding-top: 24px; }
.h-badge { align-self: flex-start; display: inline-flex; align-items: center; gap: 8px; font-size: .85rem; padding: 7px 16px; border-radius: 999px; background: rgba(34,197,94,.1); border: 1px solid rgba(34,197,94,.3); color: #4ade80; }
.h-pulse { width: 8px; height: 8px; border-radius: 50%; background: #4ade80; animation: h-pulse 1.8s infinite; }
@keyframes h-pulse { 0% { box-shadow: 0 0 0 0 rgba(74,222,128,.6); } 100% { box-shadow: 0 0 0 10px rgba(74,222,128,0); } }
.h-hero h1 { margin: 0; font-size: clamp(2.4rem, 7vw, 5rem); line-height: 1.04; font-weight: 800; letter-spacing: -.035em; max-width: 1000px; }
.h-typed { font-size: clamp(1.1rem, 2.4vw, 1.5rem); font-weight: 600; color: var(--h-muted); min-height: 1.6em; }
.h-caret { display: inline-block; width: 2px; height: 1.1em; background: var(--h-accent-2); margin-left: 3px; vertical-align: -3px; animation: h-blink 1s steps(1) infinite; }
@keyframes h-blink { 50% { opacity: 0; } }
.h-intro { margin: 0; color: #c6cadb; font-size: 1.1rem; max-width: 620px; }
.h-hero-actions { display: flex; flex-wrap: wrap; gap: 12px; }

/* Marquee */
.h-marquee { overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); margin-top: 24px; }
.h-marquee-track { display: flex; gap: 12px; width: max-content; animation: h-scroll 30s linear infinite; }
.h-marquee:hover .h-marquee-track { animation-play-state: paused; }
.h-chip { padding: 8px 18px; border-radius: 999px; border: 1px solid var(--h-border); background: var(--h-surface); color: var(--h-muted); font-weight: 600; font-size: .9rem; white-space: nowrap; }
@keyframes h-scroll { to { transform: translateX(-50%); } }

/* Sections */
.h-section { display: flex; flex-direction: column; gap: 32px; scroll-margin-top: 90px; }
.h-section-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px; }
.h-section-head h2 { margin: 0; font-size: clamp(1.8rem, 4vw, 2.6rem); font-weight: 800; letter-spacing: -.02em; }

/* Filter tabs */
.h-tabs { display: flex; gap: 8px; flex-wrap: wrap; }
.h-tab { font: inherit; font-size: .9rem; font-weight: 600; padding: 8px 18px; border-radius: 999px; border: 1px solid var(--h-border); background: transparent; color: var(--h-muted); cursor: pointer; transition: all .2s; }
.h-tab:hover { color: var(--h-text); }
.h-tab-active { background: var(--h-text); color: var(--h-bg); border-color: var(--h-text); }

/* Projects */
.h-projects { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
.h-project { position: relative; overflow: hidden; display: flex; flex-direction: column; text-decoration: none; color: inherit; transition: transform .35s, border-color .35s; animation: h-fade .5s ease both; }
.h-project:hover { transform: translateY(-6px); border-color: rgba(139,92,246,.45); }
.h-project::before { content: ''; position: absolute; inset: 0; pointer-events: none; z-index: 2; background: radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.07), transparent 60%); }
.h-project-cover { height: 210px; position: relative; display: grid; place-items: center; overflow: hidden; }
.h-project-cover span { font-size: 4rem; font-weight: 800; color: rgba(255,255,255,.9); letter-spacing: -.04em; transition: transform .5s; }
.h-project:hover .h-project-cover span { transform: scale(1.12) rotate(-3deg); }
.h-project-body { padding: 24px; display: flex; flex-direction: column; gap: 10px; }
.h-project-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.h-project-top h3 { margin: 0; font-size: 1.25rem; }
.h-arrow { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; border: 1px solid var(--h-border); transition: transform .3s, background .3s; flex-shrink: 0; }
.h-project:hover .h-arrow { transform: rotate(-45deg); background: var(--h-text); color: var(--h-bg); }
.h-project-body p { margin: 0; color: var(--h-muted); }
.h-tags { display: flex; gap: 6px; flex-wrap: wrap; }
.h-tag { font-size: .75rem; font-weight: 600; padding: 4px 10px; border-radius: 999px; background: rgba(255,255,255,.06); color: #c6cadb; }
@keyframes h-fade { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }

/* Services */
.h-services { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.h-service { padding: 28px; display: flex; flex-direction: column; gap: 10px; height: 100%; transition: transform .3s, border-color .3s; }
.h-service:hover { transform: translateY(-6px); border-color: rgba(34,211,238,.4); }
.h-service-icon { font-size: 1.6rem; width: 52px; height: 52px; display: grid; place-items: center; border-radius: 14px; background: rgba(255,255,255,.06); }
.h-service h3 { margin: 0; font-size: 1.1rem; }
.h-service p { margin: 0; }

/* Process */
.h-process { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; counter-reset: step; }
.h-step { padding: 24px; border-top: 2px solid var(--h-border); transition: border-color .3s; }
.h-step:hover { border-top-color: var(--h-accent); }
.h-step-num { font-size: 2.4rem; font-weight: 800; line-height: 1; }
.h-step h3 { margin: 12px 0 6px; font-size: 1.1rem; }
.h-step p { margin: 0; }

/* CTA */
.h-cta { text-align: center; padding: 72px 24px; border-radius: 32px; background: linear-gradient(135deg, var(--h-accent), #4f46e5 50%, var(--h-accent-2)); display: flex; flex-direction: column; align-items: center; gap: 16px; scroll-margin-top: 90px; }
.h-cta h2 { margin: 0; font-size: clamp(1.8rem, 5vw, 3rem); font-weight: 800; letter-spacing: -.02em; }
.h-cta p { margin: 0 0 8px; opacity: .92; max-width: 480px; }
.h-cta-actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
.h-btn-outline-light { background: transparent; color: #fff; border-color: rgba(255,255,255,.5); }

/* Footer */
.h-footer { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; padding: 28px 0 8px; border-top: 1px solid var(--h-border); font-size: .9rem; }
.h-footer-links { display: flex; gap: 18px; }
.h-footer-links a { color: var(--h-muted); text-decoration: none; }
.h-footer-links a:hover { color: var(--h-text); }

/* Responsive */
@media (max-width: 960px) {
  .h-services, .h-process { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 760px) {
  .h-burger { display: flex; }
  .h-nav-links { position: absolute; top: 100%; left: 16px; right: 16px; flex-direction: column; align-items: stretch; gap: 4px; padding: 12px; border-radius: 16px; background: rgba(15,16,28,.97); border: 1px solid var(--h-border); opacity: 0; transform: translateY(-8px); pointer-events: none; transition: opacity .25s, transform .25s; }
  .h-nav-open { opacity: 1; transform: none; pointer-events: auto; }
  .h-nav-cta { margin: 6px 0 0; justify-content: center; }
  .h-logo-name { display: none; }
  .h-projects, .h-services, .h-process { grid-template-columns: 1fr; }
  .h-container { gap: 80px; }
  .h-hero { min-height: auto; padding-top: 40px; }
}
`;