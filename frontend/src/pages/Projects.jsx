import React, { useState, useEffect } from 'react';
import { projectsAPI } from '../services/api';
import ProjectForm from '../components/ProjectForm';
import ProjectCard from '../components/ProjectCard';

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [filterDomain, setFilterDomain] = useState('');
  const [domains, setDomains] = useState([]);

  useEffect(() => {
    fetchProjects();
  }, [filterDomain]);

  const fetchProjects = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = filterDomain ? { domain: filterDomain } : {};
      const data = await projectsAPI.getAllProjects(params);
      setProjects(Array.isArray(data) ? data : []);
      
      // Extract unique domains
      const uniqueDomains = new Set();
      data.forEach(p => uniqueDomains.add(p.domain));
      setDomains(Array.from(uniqueDomains).sort());
    } catch (err) {
      setError('Failed to load projects. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (formData) => {
    try {
      await projectsAPI.createProject(formData);
      setShowForm(false);
      setError(null);
      fetchProjects();
    } catch (err) {
      setError('Failed to create project. Please try again.');
      console.error(err);
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await projectsAPI.deleteProject(projectId);
        fetchProjects();
      } catch (err) {
        setError('Failed to delete project. Please try again.');
        console.error(err);
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Projects</h1>
          <p className="text-slate-600">Manage your projects and generate reports</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn btn-primary text-lg px-6 py-2"
        >
          {showForm ? '✕ Cancel' : '+ New Project'}
        </button>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="alert alert-error">
          {error}
          <button
            onClick={() => setError(null)}
            className="ml-2 underline font-bold"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Project Form */}
      {showForm && (
        <div className="card">
          <h2 className="card-header">Create New Project</h2>
          <ProjectForm onSubmit={handleCreateProject} onCancel={() => setShowForm(false)} />
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-4 flex-wrap">
        <div>
          <label className="form-label text-sm">Filter by Domain:</label>
          <select
            value={filterDomain}
            onChange={(e) => setFilterDomain(e.target.value)}
            className="form-select max-w-xs"
          >
            <option value="">All Domains</option>
            {domains.map(domain => (
              <option key={domain} value={domain}>{domain}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Projects List */}
      <div>
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="spinner"></div>
          </div>
        ) : projects.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-slate-600 text-lg mb-4">
              {filterDomain ? 'No projects found in this domain.' : 'No projects yet.'}
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="btn btn-primary inline-block"
            >
              Create Your First Project
            </button>
          </div>
        ) : (
          <div className="grid gap-6">
            {projects.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                onDelete={handleDeleteProject}
              />
            ))}
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4 py-8 border-t border-slate-200">
        <div className="card text-center">
          <div className="text-3xl font-bold text-blue-600">{projects.length}</div>
          <p className="text-slate-600">Total Projects</p>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-green-600">
            {projects.filter(p => p.status === 'completed').length}
          </div>
          <p className="text-slate-600">Completed</p>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-blue-400">
            {projects.filter(p => p.status === 'in_progress').length}
          </div>
          <p className="text-slate-600">In Progress</p>
        </div>
      </div>
    </div>
  );
}

export default Projects;
