import projects from '../data/projects'

function applyFilters(list, filters = {}) {
  let result = [...list]

  const { type, technology, featured } = filters

  if (type) {
    result = result.filter((project) => project.project_type === type)
  }

  if (technology) {
    const needle = String(technology).toLowerCase()
    result = result.filter((project) =>
      (project.technologies || []).some((tech) => tech.name.toLowerCase() === needle)
    )
  }

  if (featured === true || featured === 'true' || featured === 'True' || featured === '1') {
    result = result.filter((project) => project.is_featured)
  }

  return result
}

export async function getProjects(filters = {}) {
  return applyFilters(projects, filters)
}

export async function getProjectBySlug(slug) {
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    const error = new Error('Projet introuvable')
    error.status = 404
    throw error
  }

  return project
}

export async function getTechnologies() {
  const seen = new Map()

  projects.forEach((project) => {
    ;(project.technologies || []).forEach((tech) => {
      if (!seen.has(tech.id)) seen.set(tech.id, tech)
    })
  })

  return [...seen.values()].sort((a, b) => a.order - b.order || a.name.localeCompare(b.name))
}
