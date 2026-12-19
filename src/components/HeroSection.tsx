import { PROFILE } from '../data/portfolio'
import { TerminalIcon } from './Icons'

export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="hero-grid">
      <div className="hero-content">
        <div className="hero-badge-row">
          <span className="badge text-label-sm">
            <TerminalIcon size={14} />
            <span>{PROFILE.role}</span>
          </span>
        </div>

        <h1 id="hero-heading" className="text-display-lg">
          {PROFILE.headline}
        </h1>

        <p className="text-body-lg text-muted prose-limit">{PROFILE.intro}</p>
      </div>

      <div className="hero-avatar-wrap">
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`GitHub profile @${PROFILE.handle}`}
          className="hero-avatar-link"
        >
          <img
            src={PROFILE.avatarUrl}
            alt={`${PROFILE.name} GitHub avatar`}
            width={176}
            height={176}
            className="hero-avatar"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </a>
      </div>
    </section>
  )
}
