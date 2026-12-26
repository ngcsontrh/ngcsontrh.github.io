import { PROFILE } from '../data/portfolio'
import { TerminalIcon } from './Icons'

export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="hero-content">
      <div className="hero-badge-row">
        <span className="badge text-label-sm">
          <TerminalIcon size={14} />
          <span>{PROFILE.role}</span>
        </span>
      </div>

      <h1 id="hero-heading" className="text-display-lg">
        {PROFILE.headline}
      </h1>

      <p className="text-body-lg text-muted">{PROFILE.intro}</p>
    </section>
  )
}
