import { ABOUT, EXPERIENCE_TIMELINE, PINNED_PROJECTS, PROFILE } from './portfolio'

export function buildJsonLd() {
  const siteUrl = PROFILE.siteUrl
  const personId = `${siteUrl}/#person`
  const websiteId = `${siteUrl}/#website`
  const profilePageId = `${siteUrl}/#profilepage`

  const currentRole = EXPERIENCE_TIMELINE.find((item) => item.period.includes('Present'))
  const education = EXPERIENCE_TIMELINE.find((item) => item.id === 'thuyloi-university')

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${siteUrl}/`,
        name: `${PROFILE.name} - ${PROFILE.role}`,
        description: PROFILE.intro,
        inLanguage: 'en',
        author: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': profilePageId,
        url: `${siteUrl}/`,
        name: `${PROFILE.name} - ${PROFILE.role}`,
        description: PROFILE.intro,
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: PROFILE.name,
        alternateName: PROFILE.handle,
        jobTitle: PROFILE.role,
        description: ABOUT.bio,
        url: `${siteUrl}/`,
        image: PROFILE.avatarUrl,
        email: `mailto:${PROFILE.email}`,
        sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl, PROFILE.huggingfaceUrl],
        knowsAbout: [...ABOUT.coreStack],
        knowsLanguage: ABOUT.languages.map((lang) => lang.name),
        ...(currentRole
          ? {
              worksFor: {
                '@type': 'Organization',
                name: currentRole.organization,
              },
            }
          : {}),
        ...(education
          ? {
              alumniOf: {
                '@type': 'CollegeOrUniversity',
                name: education.title,
              },
            }
          : {}),
      },
      {
        '@type': 'ItemList',
        name: 'Pinned Open-Source Projects',
        itemListElement: PINNED_PROJECTS.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareSourceCode',
            name: project.name,
            description: project.description,
            url: project.primaryAction.href,
            codeRepository: project.sourceUrl,
            keywords: project.tags.join(', '),
            author: { '@id': personId },
          },
        })),
      },
    ],
  }
}

export function buildLlmsTxt(): string {
  const lines: string[] = [
    `# ${PROFILE.name}`,
    '',
    `> ${PROFILE.role} (${ABOUT.subtitle}). ${PROFILE.intro}`,
    '',
    '## Overview',
    '',
    `- Name: ${PROFILE.name} (@${PROFILE.handle})`,
    `- Role: ${PROFILE.role}`,
    `- Website: ${PROFILE.siteUrl}/`,
    `- Email: ${PROFILE.email}`,
    `- GitHub: ${PROFILE.githubUrl}`,
    `- LinkedIn: ${PROFILE.linkedinUrl}`,
    `- Hugging Face: ${PROFILE.huggingfaceUrl}`,
    '',
    `## ${ABOUT.heading}`,
    '',
    ABOUT.bio,
    '',
    `Core Stack: ${ABOUT.coreStack.join(', ')}`,
    '',
    `Languages: ${ABOUT.languages.map((lang) => `${lang.name} (${lang.level})`).join(', ')}`,
    '',
    '## Pinned Projects',
    '',
  ]

  for (const project of PINNED_PROJECTS) {
    lines.push(`### ${project.name}`)
    lines.push('')
    lines.push(project.description)
    lines.push(`- Categories: ${project.categoryLabels.join(', ')}`)
    lines.push(`- Tech: ${project.tags.join(', ')}`)
    lines.push(`- URL: ${project.sourceUrl}`)
    lines.push('')
  }

  lines.push('## Experience & Education')
  lines.push('')

  for (const item of EXPERIENCE_TIMELINE) {
    lines.push(`### ${item.title} — ${item.organization} (${item.period})`)
    lines.push('')
    if (item.summaryLines) {
      for (const summary of item.summaryLines) {
        lines.push(`- ${summary}`)
      }
    }
    if (item.highlightsHeading) {
      lines.push('')
      lines.push(item.highlightsHeading)
    }
    if (item.highlights) {
      for (const highlight of item.highlights) {
        lines.push(`- ${highlight}`)
      }
    }
    lines.push('')
  }

  return lines.join('\n')
}

export function buildSitemapXml(): string {
  const today = new Date().toISOString().slice(0, 10)
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <url>',
    `    <loc>${PROFILE.siteUrl}/</loc>`,
    `    <lastmod>${today}</lastmod>`,
    '    <changefreq>monthly</changefreq>',
    '    <priority>1.0</priority>',
    '  </url>',
    '</urlset>',
    '',
  ].join('\n')
}
