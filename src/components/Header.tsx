import { PROFILE } from '../data/portfolio'
import { ArrowOutwardIcon } from './Icons'

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-link">
          <span className="text-title-lg">{PROFILE.name}</span>
        </a>

        <nav aria-label="Primary navigation" className="header-nav">
          <a href="#projects" className="nav-link text-label-lg">
            Projects
          </a>
          <a href="#cv" className="nav-link text-label-lg">
            Resume
          </a>
          <a href="#contact" className="nav-link text-label-lg">
            Contact
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-compact text-label-lg"
          >
            <span>GitHub</span>
            <ArrowOutwardIcon size={15} />
          </a>
        </nav>
      </div>
    </header>
  )
}
