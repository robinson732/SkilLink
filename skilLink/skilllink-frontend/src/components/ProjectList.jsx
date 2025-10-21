import React, { useEffect, useState } from 'react'
import { fetchProjects } from '../api'

export default function ProjectList() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true
    fetchProjects()
      .then((data) => mounted && setProjects(data))
      .catch((e) => mounted && setError(e.message))
      .finally(() => mounted && setLoading(false))
    return () => (mounted = false)
  }, [])

  if (loading) return <p>Loading projects...</p>
  if (error) return <p className="error">{error}</p>

  return (
    <div className="project-list">
      {projects.length === 0 ? (
        <p>No projects yet.</p>
      ) : (
        <ul>
          {projects.map((p) => (
            <li key={p.id}>
              <strong>{p.name}</strong>
              <div>{p.description}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
