import { ABOUT, EXPERIENCE_TIMELINE } from '../data/portfolio'

export function ResumeSection() {
  return (
    <section id="cv" aria-labelledby="cv-heading" className="section-block">
      <div className="section-header">
        <h2 id="cv-heading" className="text-headline-lg">
          About &amp; Resume
        </h2>
        <p className="text-body-md text-muted prose-limit">
          A quick snapshot of my engineering background, core stack, and recent roles.
        </p>
      </div>

      <div className="resume-grid">
        <article className="card about-card">
          <header className="about-header">
            <h3 className="text-title-lg">{ABOUT.heading}</h3>
            <p className="text-body-sm text-secondary">{ABOUT.subtitle}</p>
          </header>

          <p className="text-body-md text-muted">{ABOUT.bio}</p>

          <div className="stack-section">
            <span className="text-label-sm text-default">Core Stack</span>
            <div className="tag-list">
              {ABOUT.coreStack.map((item) => (
                <span key={item} className="tag text-mono-sm">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="stack-section">
            <span className="text-label-sm text-default">Languages</span>
            <ul className="languages-list">
              {ABOUT.languages.map((lang) => (
                <li key={lang.name} className="language-item">
                  <span className="text-body-sm text-default">{lang.name}</span>
                  <span className="text-mono-sm text-muted">{lang.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <div className="timeline-list">
          {EXPERIENCE_TIMELINE.map((item) => (
            <article key={item.id} className="card timeline-card">
              <div className="timeline-header">
                <h3 className="text-title-md">{item.title}</h3>
                <span className="text-mono-sm text-secondary">{item.period}</span>
              </div>
              <p className="text-body-sm text-muted">{item.organization}</p>
              {item.summaryLines && item.summaryLines.length > 0 && (
                <div className="timeline-summary-group">
                  {item.summaryLines.map((line) => (
                    <p key={line} className="text-body-sm text-muted">
                      {line}
                    </p>
                  ))}
                </div>
              )}
              {item.highlights && item.highlights.length > 0 && (
                <div className="timeline-highlights-block">
                  {item.highlightsHeading && (
                    <p className="text-label-sm text-default">{item.highlightsHeading}</p>
                  )}
                  <ul className="timeline-highlights text-body-sm text-muted">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
