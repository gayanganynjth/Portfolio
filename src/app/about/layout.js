"use client";
// layout.js
// Layout shell (background, styles, container) + data, helpers and hooks
// used by page.jsx. Place next to page.jsx, e.g. app/about/layout.js
import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Layout component                                                   */
/* ------------------------------------------------------------------ */

export default function AboutLayout({ children }) {
  return (
    <main className="about-page">
      <style>{styles}</style>
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="container">{children}</div>
    </main>
  );
}

/* ------------------------------------------------------------------ */
/*  Profile data – edit this to make the page yours                   */
/* ------------------------------------------------------------------ */
export const profile = {
  name: "Gayanga Silva",
  role: "Full-Stack Developer & IT-Enthusiast",
  location: "Trincomalee, Sri Lanka",
  email: "gayangansilva@gmail.com",
  available: true,
  careerStartYear: 2019,
  bio: [
    "I design and build fast, accessible web experiences that feel effortless to use. My work sits where clean engineering meets thoughtful design.",
    "When I'm not shipping products, I'm writing about frontend architecture, debugging backend API, or exploring new coffee spots.",
  ],
  stats: [
    { label: "Projects shipped", value: 2, suffix: "+" },
    { label: "Happy clients", value: 1, suffix: "" },
    { label: "Cups of coffee", value: 3, suffix: "+" },
  ],
  skills: [
    { name: "React", level: 95, category: "Frontend" },
    { name: "TypeScript", level: 90, category: "Frontend" },
    { name: "Tailwind CSS", level: 88, category: "Frontend" },
    { name: "Node.js", level: 85, category: "Backend" },
    { name: "PostgreSQL", level: 78, category: "Backend" },
    { name: "GraphQL", level: 75, category: "Backend" },
    { name: "Figma", level: 90, category: "Design" },
    { name: "Motion Design", level: 70, category: "Design" },
  ],
  experience: [
    {
      role: "Senior Frontend Engineer",
      company: "Nimbus Labs",
      start: "2023-03",
      end: null,
      description: "Leading the design system and performance work for a SaaS platform used by 200k+ people.",
    },
    {
      role: "Full-Stack Developer",
      company: "Brightwave Studio",
      start: "2021-01",
      end: "2023-02",
      description: "Built client web apps end to end, from API design to pixel-perfect interfaces.",
    },
    {
      role: "Junior Web Developer",
      company: "Pixel & Co.",
      start: "2019-06",
      end: "2020-12",
      description: "Shipped marketing sites and learned the craft of responsive, accessible UI.",
    },
  ],
  values: [
    { icon: "⚡", title: "Performance first", text: "Every millisecond counts. I build lean and measure everything." },
    { icon: "🎯", title: "User focused", text: "Design decisions start with real people and real problems." },
    { icon: "🤝", title: "Clear communication", text: "No jargon walls. You always know where the project stands." },
  ],
  socials: [
    { label: "GitHub", url: "https://www.linkedin.com/in/gayanga-nayanajith-4841022a5/" },
    { label: "LinkedIn", url: "https://github.com/gayanganynjth" },
  ],
};

/* ------------------------------------------------------------------ */
/*  Pure helpers                                                       */
/* ------------------------------------------------------------------ */


export function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

/** Years since the given start year (minimum 1). */
export function getYearsOfExperience(startYear) {
  return 2026 - startYear;
}

/** "2021-01" -> "Jan 2021" */
export function formatMonth(value) {
  if (!value) return "Present";
  const [year, month] = value.split("-").map(Number);
  return new Date(year, month - 1).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

const CURRENT_DATE = new Date("2026-12-01");
/** Builds "Jan 2021 — Feb 2023 · 2 yrs 2 mos" */
export function formatDateRange(start, end) {
  const startDate = new Date(start + "-01");
  const endDate = end ? new Date(end + "-01") : CURRENT_DATE;
  const totalMonths =
    (endDate.getFullYear() - startDate.getFullYear()) * 12 +
    (endDate.getMonth() - startDate.getMonth()) + 1;

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const duration = [
    years ? `${years} yr${years > 1 ? "s" : ""}` : "",
    months ? `${months} mo${months > 1 ? "s" : ""}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return `${formatMonth(start)} — ${formatMonth(end)} · ${duration}`;
}

/** Groups skills into { Frontend: [...], Backend: [...] } */
export function groupSkillsByCategory(skills = []) {
  return skills.reduce((groups, skill) => {
    (groups[skill.category] ||= []).push(skill);
    return groups;
  }, {});
}

/** Formats 1200 -> "1.2k" */
export function formatNumber(n) {
  return n >= 1000 ? `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k` : String(n);
}

/** Copies text to clipboard, returns true on success. */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------ */
/*  Hooks                                                              */
/* ------------------------------------------------------------------ */

/** Returns [ref, inView]; inView flips true once the element is visible. */
export function useInView(options = { threshold: 0.2 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || inView) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, options);
    observer.observe(node);
    return () => observer.disconnect();
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps

  return [ref, inView];
}

/** Animates a number from 0 to target once `start` is true. */
export function useCountUp(target, start = true, duration = 1600) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let frame;
    const begin = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - begin) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, start, duration]);

  return value;
}

/** Tracks the mouse position relative to an element, for glow effects. */
export function useMouseGlow() {
  const ref = useRef(null);
  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };
  return [ref, handleMove];
}

/* ------------------------------------------------------------------ */
/*  Styles (scoped to .about-page)                                     */
/* ------------------------------------------------------------------ */

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

.about-page {
  --bg: #0a0b14;
  --surface: rgba(255,255,255,0.04);
  --border: rgba(255,255,255,0.08);
  --text: #eef0f8;
  --muted: #9097b1;
  --accent: #8b5cf6;
  --accent-2: #22d3ee;
  --radius: 20px;
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  background: var(--bg);
  color: var(--text);
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  line-height: 1.6;
}
.about-page *, .about-page *::before, .about-page *::after { box-sizing: border-box; }
.about-page h1, .about-page h2, .about-page h3, .about-page p { margin: 0; }

.container { position: relative; z-index: 1; max-width: 1040px; margin: 0 auto; padding: 64px 16px 32px; display: flex; flex-direction: column; gap: 72px; }

.bg-orb { position: absolute; border-radius: 50%; filter: blur(120px); opacity: .35; pointer-events: none; }
.orb-1 { width: 520px; height: 520px; background: var(--accent); top: -160px; left: -160px; }
.orb-2 { width: 440px; height: 440px; background: var(--accent-2); top: 40%; right: -200px; opacity: .2; }

.glass { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); backdrop-filter: blur(16px); }
.muted { color: var(--muted); }
.small { font-size: .85rem; }
.accent { color: var(--accent-2); }
.gradient-text { background: linear-gradient(90deg, var(--accent), var(--accent-2)); -webkit-background-clip: text; background-clip: text; color: transparent; }
.eyebrow { display: inline-block; font-size: .75rem; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: var(--accent-2); margin-bottom: 10px; }

/* Reveal animation */
.reveal { opacity: 0; transform: translateY(24px); transition: opacity .7s ease, transform .7s cubic-bezier(.2,.7,.2,1); }
.reveal.is-visible { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .reveal { opacity: 1; transform: none; transition: none; } }

/* Hero */
.hero { position: relative; display: grid; grid-template-columns: auto 1fr; gap: 48px; padding: 48px; overflow: hidden; }
.glow::before { content: ''; position: absolute; inset: 0; pointer-events: none; background: radial-gradient(400px circle at var(--mx, 50%) var(--my, 50%), rgba(139,92,246,.15), transparent 60%); }
.avatar-wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; }
.avatar { width: 168px; height: 168px; border-radius: 32px; overflow: hidden; display: grid; place-items: center; font-size: 3.2rem; font-weight: 800; background: linear-gradient(135deg, var(--accent), var(--accent-2)); box-shadow: 0 20px 60px -15px rgba(139,92,246,.6); transform: rotate(-4deg); transition: transform .4s; }
.avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
.avatar:hover { transform: rotate(0) scale(1.03); }
.badge { display: inline-flex; align-items: center; gap: 8px; font-size: .8rem; padding: 6px 14px; border-radius: 999px; background: rgba(34,197,94,.1); border: 1px solid rgba(34,197,94,.3); color: #4ade80; }
.pulse { width: 8px; height: 8px; border-radius: 50%; background: #4ade80; animation: pulse 1.8s infinite; }
@keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(74,222,128,.6); } 100% { box-shadow: 0 0 0 10px rgba(74,222,128,0); } }
.hero-text { display: flex; flex-direction: column; gap: 18px; }
.hero h1 { font-size: clamp(2rem, 5vw, 3.2rem); line-height: 1.1; font-weight: 800; letter-spacing: -.02em; }
.role { color: var(--muted); margin-top: 10px; font-weight: 500; }
.bio { color: #c6cadb; margin-bottom: 10px; }
.hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
.socials { display: flex; gap: 16px; margin-left: 8px; }
.socials a { color: var(--muted); text-decoration: none; font-size: .9rem; transition: color .2s; }
.socials a:hover { color: var(--text); }

/* Buttons */
.btn { font: inherit; font-weight: 600; font-size: .95rem; padding: 12px 22px; border-radius: 12px; cursor: pointer; text-decoration: none; border: 1px solid transparent; transition: transform .2s, box-shadow .2s, background .2s; }
.btn:hover { transform: translateY(-2px); }
.btn-primary { background: linear-gradient(90deg, var(--accent), #6d28d9); color: #fff; box-shadow: 0 10px 30px -10px rgba(139,92,246,.7); }
.btn-ghost { background: transparent; color: var(--text); border-color: var(--border); }
.btn-ghost:hover { background: var(--surface); }
.btn-light { background: #fff; color: #111; display: inline-block; }

/* Stats */
.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.stat-card { padding: 28px; display: flex; flex-direction: column; gap: 4px; transition: transform .3s, border-color .3s; }
.stat-card:hover { transform: translateY(-4px); border-color: rgba(139,92,246,.4); }
.stat-value { font-size: 2.4rem; font-weight: 800; letter-spacing: -.02em; }
.stat-label { color: var(--muted); font-size: .9rem; }

/* Sections */
.section { display: flex; flex-direction: column; gap: 28px; }
.section-heading h2 { font-size: clamp(1.6rem, 3.5vw, 2.2rem); font-weight: 700; letter-spacing: -.01em; }

/* Skills */
.tabs { display: flex; gap: 8px; flex-wrap: wrap; }
.tab { font: inherit; font-size: .9rem; font-weight: 600; padding: 8px 18px; border-radius: 999px; border: 1px solid var(--border); background: transparent; color: var(--muted); cursor: pointer; transition: all .2s; }
.tab:hover { color: var(--text); }
.tab-active { background: var(--text); color: var(--bg); border-color: var(--text); }
.skills-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px 40px; padding: 32px; animation: fadeIn .4s ease; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.skill-top { display: flex; justify-content: space-between; font-weight: 600; margin-bottom: 8px; }
.skill-track { height: 8px; border-radius: 999px; background: rgba(255,255,255,.06); overflow: hidden; }
.skill-fill { height: 100%; border-radius: inherit; background: linear-gradient(90deg, var(--accent), var(--accent-2)); transition: width 1.2s cubic-bezier(.2,.7,.2,1); }

/* Timeline */
.timeline { list-style: none; margin: 0; padding: 0 0 0 28px; position: relative; display: flex; flex-direction: column; gap: 20px; }
.timeline::before { content: ''; position: absolute; left: 7px; top: 8px; bottom: 8px; width: 2px; background: linear-gradient(var(--accent), transparent); }
.timeline-item { position: relative; }
.dot { position: absolute; left: -28px; top: 26px; width: 16px; height: 16px; border-radius: 50%; background: var(--bg); border: 2px solid var(--accent); }
.dot-current { background: var(--accent); box-shadow: 0 0 0 6px rgba(139,92,246,.2); }
.timeline-card { padding: 24px; display: flex; flex-direction: column; gap: 6px; transition: transform .3s, border-color .3s; }
.timeline-card:hover { transform: translateX(6px); border-color: rgba(139,92,246,.4); }
.timeline-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px; }
.timeline-head h3 { font-size: 1.15rem; }
.company { color: var(--accent-2); font-weight: 600; }
.timeline-card p { color: #c6cadb; margin-top: 4px; }

/* Values */
.values { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.value-card { padding: 28px; height: 100%; display: flex; flex-direction: column; gap: 10px; transition: transform .3s, border-color .3s; }
.value-card:hover { transform: translateY(-6px); border-color: rgba(34,211,238,.4); }
.value-icon { font-size: 1.8rem; width: 52px; height: 52px; display: grid; place-items: center; border-radius: 14px; background: rgba(255,255,255,.06); }

/* CTA */
.cta { text-align: center; padding: 56px 24px; border-radius: 28px; background: linear-gradient(135deg, var(--accent), #4f46e5 50%, var(--accent-2)); display: flex; flex-direction: column; align-items: center; gap: 14px; }
.cta h2 { font-size: clamp(1.6rem, 4vw, 2.4rem); font-weight: 800; }
.cta p { opacity: .9; max-width: 460px; margin-bottom: 8px; }
.about-page footer { text-align: center; }

/* Responsive */
@media (max-width: 820px) {
  .hero { grid-template-columns: 1fr; padding: 32px 24px; gap: 32px; text-align: center; }
  .hero-actions { justify-content: center; }
  .socials { margin-left: 0; width: 100%; justify-content: center; }
  .stats, .values { grid-template-columns: 1fr; }
  .skills-grid { grid-template-columns: 1fr; padding: 24px; }
  .container { gap: 56px; padding-top: 40px; }
}
`;