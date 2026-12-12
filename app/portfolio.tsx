import { ProjectShowcase } from "./project-showcase";
import { portfolioCopy, type Locale } from "./portfolio-copy";

const resume = "/Yousef-Hegazy-Resume.pdf";
const email = "yousefashraf14725@gmail.com";
const linkedin = "https://www.linkedin.com/in/yousef-ashraf-hegazy/";
const github = "https://github.com/Yousef-Hegazy";

function ResumeLink({ label }: { label: string }) {
  return <a href={resume} download className="button button-primary">{label} <span aria-hidden="true">↓</span></a>;
}

function LocaleLink({ locale, hash = "" }: { locale: Locale; hash?: string }) {
  return locale === "en"
    ? <a className="locale-switch" href={`/ar${hash}`} hrefLang="ar" lang="ar" dir="rtl">العربية</a>
    : <a className="locale-switch" href={`/${hash}`} hrefLang="en" lang="en" dir="ltr">English</a>;
}

function HeroArtwork() {
  return (
    <figure className="hero-art" aria-hidden="true">
      <div className="art-grid" />
      <div className="art-orbit art-orbit-one" />
      <div className="art-orbit art-orbit-two" />
      <div className="art-plane plane-base"><i /></div>
      <div className="art-plane plane-mid"><i /></div>
      <div className="art-plane plane-top"><i /></div>
      <div className="hero-capture capture-khadamat"><span /></div>
      <div className="hero-capture capture-onekit"><span /></div>
      <div className="hero-capture capture-iscope"><span /></div>
      <span className="art-cross art-cross-one">+</span>
      <span className="art-cross art-cross-two">+</span>
      <span className="art-cross art-cross-three">+</span>
      <span className="art-cross art-cross-four">+</span>
    </figure>
  );
}

export function Portfolio({ locale }: { locale: Locale }) {
  const copy = portfolioCopy[locale];
  const fullName = `${copy.firstName} ${copy.lastName}`;

  return (
    <>
      <a className="skip" href="#main">{copy.skip}</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a href="#top" className="wordmark" aria-label={`${fullName} · ${copy.home}`}><span aria-hidden="true" dir="ltr">YH</span> {fullName}</a>
          <nav aria-label={copy.navigation}>
            <a href="#work">{copy.work}</a>
            <a href="#experience">{copy.experienceTitle}</a>
            <a href="#contact">{copy.contact}</a>
          </nav>
          <div className="header-actions">
            <LocaleLink locale={locale} />
            <a href={resume} download className="header-resume" aria-label={copy.downloadResume}>{copy.resume} <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero-sequence" id="top" aria-labelledby="hero-title">
          <div className="hero shell">
            <div className="hero-copy">
              <p className="index"><span className="record-dot" /> {copy.role}</p>
              <h1 id="hero-title">{copy.firstName}<br /><em>{copy.lastName}.</em></h1>
              <p className="hero-description">{copy.introduction}</p>
              <div className="hero-actions">
                <ResumeLink label={copy.downloadResume} />
                <a className="text-link" href="#work">{copy.explore} <span className="diagonal-arrow" aria-hidden="true">↗</span></a>
              </div>
            </div>
            <HeroArtwork />
            <div className="hero-facts">
              <span><strong>{copy.years}</strong>{copy.yearsDetail}</span>
              <span><strong>{copy.location}</strong> · {copy.availability}</span>
            </div>
          </div>
        </section>

        <section id="work" className="work section" aria-labelledby="work-title">
          <div className="shell">
            <div className="section-intro">
              <h2 id="work-title">{copy.workTitle}<span>.</span></h2>
              <p>{copy.workIntro}</p>
            </div>
            {copy.projects.map((project) => (
              <article className={`case case-${project.id}`} aria-labelledby={`${project.id}-name`} key={project.id}>
                <div className="case-copy">
                  <p className="index case-index">{project.sector}</p>
                  <h3 id={`${project.id}-name`}><bdi>{project.name}</bdi></h3>
                  <p className="case-headline">{project.headline}</p>
                  <p className="case-summary">{project.summary}</p>
                  <p className="case-role">{project.role}</p>
                  <ul className="stack" aria-label={copy.stack}>
                    {project.stack.map((technology) => <li key={technology}><bdi>{technology}</bdi></li>)}
                  </ul>
                  <a className="project-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`${copy.showcase.live} · ${project.name}`}>
                    {copy.showcase.live} <span className="diagonal-arrow" aria-hidden="true">↗</span>
                  </a>
                </div>
                <ProjectShowcase project={project} labels={copy.showcase} />
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section experience shell" aria-labelledby="experience-title">
          <div className="section-intro">
            <h2 id="experience-title">{copy.experienceTitle}<span>.</span></h2>
            <p>{copy.experienceIntro}</p>
          </div>
          <div className="timeline">
            {copy.experience.map((job) => (
              <article className="job" key={job.title}>
                <div><p className="index">{job.period}</p><p className="job-company">{job.company}</p></div>
                <div><h3>{job.title}</h3><p>{job.summary}</p>{job.detail && <p>{job.detail}</p>}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section capabilities" aria-labelledby="capabilities-title">
          <div className="shell capability-layout">
            <div>
              <h2 id="capabilities-title">{copy.capabilitiesTitle}<span>.</span></h2>
              <div className="education">
                <h3>{copy.educationTitle}</h3>
                <p>{copy.degree}<br />{copy.university}</p>
                <p>{copy.arabic}<br />{copy.english}</p>
              </div>
            </div>
            <div className="disclosures">
              {copy.capabilities.map(([title, detail]) => (
                <details key={title}><summary>{title}</summary><p>{detail}</p></details>
              ))}
              <details>
                <summary>{copy.certificationTitle}</summary>
                <ul>{copy.credentials.map(([issuer, name]) => <li key={name}><strong><bdi>{issuer}</bdi></strong> · {name}</li>)}</ul>
              </details>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <div className="shell">
            <div className="contact-inner">
              <div>
                <p className="index"><span className="record-dot" /> {copy.contact}</p>
                <h2 id="contact-title">{copy.contactTitle}<span>.</span></h2>
                <p>{copy.contactIntro}</p>
                <div className="contact-links">
                  <a className="contact-email" href={`mailto:${email}`}><bdi>{email}</bdi> <span className="diagonal-arrow" aria-hidden="true">↗</span></a>
                  <a href={linkedin} target="_blank" rel="noreferrer">{copy.linkedin} <span className="diagonal-arrow" aria-hidden="true">↗</span></a>
                </div>
              </div>
              <ResumeLink label={copy.downloadResume} />
            </div>
            <footer>
              <a href="#top" className="wordmark"><span aria-hidden="true" dir="ltr">YH</span> {fullName}</a>
              <div>
                <LocaleLink locale={locale} hash="#contact" />
                <a href={github} target="_blank" rel="noreferrer" lang="en">GitHub <span className="diagonal-arrow" aria-hidden="true">↗</span></a>
              </div>
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}
