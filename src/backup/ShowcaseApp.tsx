import { useState } from "react";
import { certifications, education, experience, links, profile, projects, skills } from "../data";
import { experienceLabel, jobDuration } from "../experience";
import { useTheme } from "../useTheme";
import "./showcase.css";

/**
 * BACKUP DESIGN. Not used by the live site.
 * To preview it, in src/main.tsx change the App import to: import App from "./backup/ShowcaseApp";
 */
export default function ShowcaseApp() {
  const [theme, toggleTheme] = useTheme();
  const [openJob, setOpenJob] = useState<number | null>(null);

  return (
    <>
      <section className="sc-hero">
        <div className="wrap">
          <header className="sc-bar">
            <strong>{profile.name}</strong>
            <button type="button" className="toggle" role="switch" aria-checked={theme === "dark"} aria-label="Dark mode" onClick={toggleTheme}>
              <span className="track" aria-hidden="true"><span className="knob" /></span>
              {theme === "dark" ? "Dark" : "Light"} mode
            </button>
          </header>
          <div className="sc-headline">
            <p className="eyebrow">{profile.heroTitle}</p>
            <h1>Enterprise workflows, engineered on Microsoft 365.</h1>
            <p className="lead">
              {experienceLabel()} across SharePoint, SPFx, Power Apps, Power Automate and Dataverse. Migrations,
              automation and apps that teams rely on every day.
            </p>
            <div className="actions">
              <a className="btn primary" href="#projects">Explore my work</a>
              <a className="btn" href="#contact">Contact me</a>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <section className="sc-section">
          <h2 className="sc-h2">Built for the way enterprises actually work.</h2>
          <p className="about">{profile.about}</p>
        </section>

        <section className="sc-section">
          <div className="grid">
            {skills.map((g) => (
              <div className="sc-feature card" key={g.name}>
                <div className="bar" style={{ background: g.color }} />
                <div className="body">
                  <h3 style={{ margin: "0 0 14px", fontSize: 19 }}>{g.name}</h3>
                  <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="sc-section">
          <h2 className="sc-h2">Featured solutions</h2>
          <div className="grid">
            {projects.map((p) => (
              <article className="sc-project card" key={p.title}>
                <div className="art" />
                <div className="body">
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <div className="chips">{p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="sc-section">
          <h2 className="sc-h2">Experience</h2>
          <div className="sc-jobs">
            {experience.map((job, i) => {
              const open = openJob === i;
              return (
                <div className="sc-job card" key={job.company}>
                  <div className="period">{job.period} ({jobDuration(job.start, job.end)})</div>
                  <h3 style={{ margin: "6px 0 2px", fontSize: 19 }}>{job.role}</h3>
                  <div className="company">{job.company}</div>
                  <ul className="points">{job.summary.map((p) => <li key={p}>{p}</li>)}</ul>
                  {open && (
                    <div className="more">
                      <ul>{job.details.map((d) => <li key={d}>{d}</li>)}</ul>
                      <div className="chips">{job.tech.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
                    </div>
                  )}
                  <button type="button" className="more-btn" aria-expanded={open} onClick={() => setOpenJob(open ? null : i)}>
                    {open ? "Show less" : "Show more"}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <section className="sc-section">
          <div className="grid">
            <div className="pair card">
              <h2>Certifications</h2>
              {certifications.map((c) => <p key={c}>{c}</p>)}
            </div>
            <div className="pair card">
              <h2>Education</h2>
              {education.map((e) => <p key={e.title}><strong>{e.title}</strong><br /><span className="muted">{e.detail}</span></p>)}
            </div>
          </div>
        </section>
      </div>

      <footer id="contact" className="sc-footer">
        <div className="wrap">
          <div style={{ flex: "2 1 360px" }}>
            <h2 style={{ margin: "0 0 10px", fontSize: "clamp(26px,3.6vw,40px)" }}>Let's build something that works.</h2>
            <p style={{ margin: 0, opacity: 0.85 }}>Open to Microsoft 365, SPFx and Power Platform opportunities.</p>
          </div>
          <div style={{ flex: "1 1 220px" }}>
            <a href={`mailto:${links.email}`}>{links.email}</a>
            <a href={links.linkedin}>LinkedIn</a>
            <a href={links.github}>GitHub</a>
          </div>
        </div>
      </footer>
    </>
  );
}
