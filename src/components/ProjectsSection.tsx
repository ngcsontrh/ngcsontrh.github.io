import { useState } from 'react'
import { PINNED_PROJECTS, PROJECT_FILTERS, type ProjectCategory } from '../data/portfolio'
import { ArrowOutwardIcon, CodeIcon } from './Icons'

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all')

  const visibleProjects =
    selectedCategory === 'all'
      ? PINNED_PROJECTS
      : PINNED_PROJECTS.filter((project) => project.categories.includes(selectedCategory))

  return (
    <section id="projects" aria-labelledby="projects-heading" className="section-block">
      <div className="section-header section-header-row">
        <div className="section-title-group">
          <h2 id="projects-heading" className="text-headline-lg">
            Pinned Projects
          </h2>
          <p className="text-body-md text-muted prose-limit">
            Highlighted open-source repositories pinned on my GitHub profile.
          </p>
        </div>

        <div role="group" aria-label="Filter projects by category" className="filter-group">
          {PROJECT_FILTERS.map((filter) => {
            const categoryId = filter.id
            const isActive = selectedCategory === categoryId
            const count =
              categoryId === 'all'
                ? PINNED_PROJECTS.length
                : PINNED_PROJECTS.filter((project) => project.categories.includes(categoryId))
                    .length

            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(filter.id)}
                className={`filter-chip text-label-sm ${isActive ? 'is-active' : ''}`}
              >
                {filter.label} ({count})
              </button>
            )
          })}
        </div>
      </div>

      <div className="projects-grid">
        {visibleProjects.map((project) => (
          <article key={project.id} className="card card-interactive project-card">
            <div className="project-card-body">
              <header className="project-card-header">
                <h3 className="text-title-lg">{project.name}</h3>
                <div className="project-categories">
                  {project.categoryLabels.map((label) => (
                    <span key={label} className="badge badge-sm text-mono-sm">
                      {label}
                    </span>
                  ))}
                </div>
              </header>

              <p className="text-body-md text-muted">{project.description}</p>

              <div className="tag-list">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag text-mono-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <footer className="project-card-footer">
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="source-link text-label-lg"
              >
                <CodeIcon size={16} />
                <span>{project.sourceLabel ?? 'Source'}</span>
              </a>

              <a
                href={project.primaryAction.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-compact btn-primary text-label-sm"
              >
                <span>{project.primaryAction.label}</span>
                <ArrowOutwardIcon size={14} />
              </a>
            </footer>
          </article>
        ))}
      </div>
    </section>
  )
}
