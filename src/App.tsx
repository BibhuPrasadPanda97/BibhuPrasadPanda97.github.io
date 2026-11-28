import { useEffect, useState } from "react";
import { certifications, education, experience, links, profile, projects, skills } from "./data";
import { experienceLabel, jobDuration } from "./experience";
import { useTheme } from "./useTheme";

const NAV: Array<[string, string]> = [
  ["about", "About"],
  ["skills", "Expertise"],
  ["experience", "Experience"],
  ["projects", "Solutions"],
  ["contact", "Contact"],
];

const SHOW_TOP_AFTER = 0.6; // show the back-to-top button after 60% of the page is scrolled

function scrollToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [openJob, setOpenJob] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setShowTop(max > 0 && window.scrollY / max > SHOW_TOP_AFTER);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  const totalExperience = experienceLabel();
  const current = experience[0];

  return (
    <>
      <header className="topbar" id="top">
        <div className="wrap">
          <a
            className="brand"
            href="#top"
            aria-label={`${profile.name}, go to top of page`}
            onClick={(e: { preventDefault(): void }) => {
              e.preventDefault();
              setMenuOpen(false);
              scrollToTop();
            }}
          >
            <span className="logo" aria-hidden="true">BP</span>
            <span className="brand-name">{profile.name}</span>
          </a>
          <div className="bar-right">
            <nav id="site-nav" className={menuOpen ? "nav open" : "nav"} aria-label="Sections">
              {NAV.map(([id, label]) => (
                <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
              ))}
            </nav>
            <button
              type="button"
              className="toggle"
              role="switch"
              aria-checked={theme === "dark"}
              aria-label="Dark mode"
              onClick={toggleTheme}
            >
              <span className="track" aria-hidden="true"><span className="knob" /></span>
              <span className="toggle-text">{theme === "dark" ? "Dark" : "Light"} mode</span>
            </button>
            <button
              type="button"
              className="menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="site-nav"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main>
        <div className="page-body">
        <section className="hero">
          <div className="wrap">
            <div className="hero-copy">
              <p className="eyebrow">Microsoft 365 and Power Platform</p>
              <h1>{profile.name}</h1>
              <p className="subtitle">{profile.heroTitle}</p>
              <p className="lead">
                {totalExperience} of experience designing, migrating and automating enterprise solutions with
                SharePoint, SPFx, Power Apps, Power Automate and Dataverse.
              </p>
              <div className="actions">
                <a className="btn primary" href="#projects">View projects</a>
                <a className="btn" href="#contact">Get in touch</a>
              </div>
            </div>
            <aside className="hero-card card" aria-label="Current role and certifications">
              <div className="who">
                <span className="avatar" aria-hidden="true">BP</span>
                <div>
                  <div style={{ fontWeight: 600 }}>Currently at {current.company}</div>
                  <div className="muted" style={{ fontSize: 14 }}>
                    Since Nov 2024 ({jobDuration(current.start)})
                  </div>
                </div>
              </div>
              <div className="rule" />
              <div className="label">Microsoft certifications</div>
              {certifications.map((c) => (
                <div className="bullet" key={c}>{c}</div>
              ))}
              <div className="rule" />
              <div className="muted" style={{ fontSize: 14 }}>
                SPFx, Power Apps, Power Automate, Dataverse, Microsoft Entra ID
              </div>
            </aside>
          </div>
        </section>

        <div className="wrap">
          <section id="about" className="block">
            <h2 className="section-title">About</h2>
            <p className="about">{profile.about}</p>
          </section>

          <section id="skills" className="block">
            <h2 className="section-title">Expertise</h2>
            <div className="grid">
              {skills.map((g) => (
                <div className="skill card" key={g.name} style={{ borderTopColor: g.color }}>
                  <h3>{g.name}</h3>
                  <div className="chips">
                    {g.items.map((i) => <span className="chip" key={i}>{i}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="experience" className="block">
            <h2 className="section-title">Experience</h2>
            <p className="hint">Select Show more on a role to see the full details.</p>
            <ol className="timeline">
              {experience.map((job, i) => {
                const open = openJob === i;
                const panelId = `job-details-${i}`;
                return (
                  <li className="job card" key={job.company}>
                    <div className="job-head">
                      <h3>{job.role}</h3>
                      <span className="period">{job.period} ({jobDuration(job.start, job.end)})</span>
                    </div>
                    <div className="company">{job.company}</div>
                    <ul className="points">
                      {job.summary.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                    {open && (
                      <div className="more" id={panelId}>
                        <ul>
                          {job.details.map((d) => <li key={d}>{d}</li>)}
                        </ul>
                        <div className="chips">
                          {job.tech.map((t) => <span className="chip" key={t}>{t}</span>)}
                        </div>
                      </div>
                    )}
                    <button
                      type="button"
                      className="more-btn"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenJob(open ? null : i)}
                    >
                      {open ? "Show less" : "Show more"}
                    </button>
                  </li>
                );
              })}
            </ol>
          </section>

          <section id="projects" className="block">
            <h2 className="section-title">Solutions</h2>
            <div className="grid">
              {projects.map((p) => (
                <article className="project card" key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <div className="chips">
                    {p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="block">
            <div className="grid">
              <div className="pair card">
                <h2>Education</h2>
                {education.map((e) => (
                  <p key={e.title}><strong>{e.title}</strong><br /><span className="muted">{e.detail}</span></p>
                ))}
              </div>
              <div className="pair card">
                <h2>Certifications</h2>
                {certifications.map((c) => <p key={c}>{c}</p>)}
              </div>
            </div>
          </section>
        </div>

        <div className="to-top-wrap">
          <a
            className={showTop ? "to-top visible" : "to-top"}
            href="#top"
            aria-label="Back to top"
            aria-hidden={!showTop}
            tabIndex={showTop ? 0 : -1}
            onClick={(e: { preventDefault(): void }) => {
              e.preventDefault();
              scrollToTop();
            }}
          >
            <svg width="18" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </a>
        </div>
        </div>

        <section id="contact" className="contact">
          <div className="wrap">
            <div>
              <h2>Let's work together</h2>
              <p>Open to Microsoft 365, SPFx and Power Platform opportunities.</p>
            </div>
            <div className="actions">
              <a className="btn solid" href={`mailto:${links.email}`}>Email me</a>
              <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="btn" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}
