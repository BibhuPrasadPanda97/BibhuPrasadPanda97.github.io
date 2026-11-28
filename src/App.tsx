import { useEffect, useState } from "react";
import {
  certifications, education, experience, links, profile, projects, skills, stats,
} from "./data";

const sections = ["about", "skills", "experience", "projects", "education", "contact"] as const;

export default function App() {
  const [active, setActive] = useState<string>("about");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <header className="nav">
        <a className="brand" href="#top">BP</a>
        <nav>
          {sections.map((s) => (
            <a key={s} href={`#${s}`} className={active === s ? "active" : ""}>{s}</a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <p className="eyebrow">Hello, I'm</p>
          <h1>{profile.name}</h1>
          <h2>{profile.title}</h2>
          <p className="lead">{profile.tagline}</p>
          <div className="cta">
            <a className="btn primary" href="#projects">View my work</a>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
          <ul className="stats">
            {stats.map((s) => (
              <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>
            ))}
          </ul>
        </section>

        <section id="about">
          <h3>About</h3>
          <p className="prose">{profile.about}</p>
        </section>

        <section id="skills">
          <h3>Skills</h3>
          <div className="grid">
            {Object.entries(skills).map(([group, items]) => (
              <div className="card" key={group}>
                <h4>{group}</h4>
                <div className="chips">{items.map((i) => <span key={i}>{i}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience">
          <h3>Experience</h3>
          <ol className="timeline">
            {experience.map((j) => (
              <li key={j.company}>
                <div className="row"><h4>{j.role} <em>@ {j.company}</em></h4><time>{j.period}</time></div>
                <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects">
          <h3>Projects</h3>
          <div className="grid">
            {projects.map((p) => (
              <article className="card" key={p.title}>
                <h4>{p.title}</h4>
                <p>{p.summary}</p>
                <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="education">
          <h3>Education & Certifications</h3>
          <div className="grid">
            <div className="card">
              <h4>Education</h4>
              {education.map((e) => (
                <p key={e.title}><strong>{e.title}</strong><br />{e.place}, {e.period}</p>
              ))}
            </div>
            <div className="card">
              <h4>Certifications</h4>
              <ul className="plain">{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="contact">
          <h3>Contact</h3>
          <p className="prose">Open to interesting Microsoft 365, SPFx and Power Platform work.</p>
          <div className="cta">
            {links.email && <a className="btn primary" href={`mailto:${links.email}`}>Email me</a>}
            {links.linkedin && <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {links.github && <a className="btn" href={links.github} target="_blank" rel="noreferrer">GitHub</a>}
          </div>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}
