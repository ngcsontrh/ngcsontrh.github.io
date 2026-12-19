import { PROFILE } from '../data/portfolio'
import { ArrowOutwardIcon, GitHubIcon, HuggingFaceIcon, LinkedInIcon, MailIcon } from './Icons'

export function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container footer-main">
        <div className="footer-copy">
          <h2 className="text-title-lg">Get in touch</h2>
          <p className="text-body-md text-muted">
            Want to chat about a project or engineering role? Feel free to reach out.
          </p>
        </div>

        <div className="footer-actions">
          <a href={`mailto:${PROFILE.email}`} className="btn btn-outline text-label-lg">
            <MailIcon size={16} className="text-primary" />
            <span>{PROFILE.email}</span>
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline text-label-lg"
          >
            <GitHubIcon size={16} />
            <span>GitHub</span>
            <ArrowOutwardIcon size={15} />
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline text-label-lg"
          >
            <LinkedInIcon size={16} />
            <span>LinkedIn</span>
            <ArrowOutwardIcon size={15} />
          </a>

          <a
            href={PROFILE.huggingfaceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline text-label-lg"
          >
            <HuggingFaceIcon size={16} />
            <span>Hugging Face</span>
            <ArrowOutwardIcon size={15} />
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span className="text-mono-sm text-muted">{PROFILE.copyright}</span>
      </div>
    </footer>
  )
}
