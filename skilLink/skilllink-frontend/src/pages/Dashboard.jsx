import React from 'react'
import ProjectList from '../components/ProjectList'
import RoleAssignForm from '../components/RoleAssignForm'

export default function Dashboard() {
  return (
    <div className="dashboard container">
      <h2>Dashboard</h2>
      <div className="grid">
        <section className="left">
          <ProjectList />
        </section>
        <aside className="right">
          <RoleAssignForm />
        </aside>
      </div>
    </div>
  )
}
