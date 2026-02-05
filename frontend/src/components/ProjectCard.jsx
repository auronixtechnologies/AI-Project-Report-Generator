import React from 'react';
import { Link } from 'react-router-dom';

function ProjectCard({ project, onDelete }) {
  return (
    <div className="card">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-2xl font-bold text-slate-900 mb-1">{project.title}</h3>
          <div className="flex gap-2 flex-wrap">
            <span className="badge badge-info">{project.domain}</span>
            <span className={`badge ${
              project.status === 'completed' ? 'badge-success' :
              project.status === 'in_progress' ? 'badge-warning' :
              'badge-info'
            }`}>
              {project.status.replace('_', ' ')}
            </span>
          </div>
        </div>
        <button
          onClick={() => onDelete(project.id)}
          className="text-red-600 hover:text-red-800 text-2xl"
          title="Delete project"
        >
          ×
        </button>
      </div>

      {project.description && (
        <p className="text-slate-600 mb-4">{project.description}</p>
      )}

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        {project.technologies.length > 0 && (
          <div>
            <h4 className="font-bold text-slate-900 mb-2">Technologies</h4>
            <div className="flex flex-wrap gap-1">
              {project.technologies.map((tech, idx) => (
                <span key={idx} className="badge badge-info text-xs">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {project.team_members.length > 0 && (
          <div>
            <h4 className="font-bold text-slate-900 mb-2">Team Members</h4>
            <div className="flex flex-wrap gap-1">
              {project.team_members.map((member, idx) => (
                <span key={idx} className="badge badge-success text-xs">
                  {member}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {project.features.length > 0 && (
        <div className="mb-4">
          <h4 className="font-bold text-slate-900 mb-2">Features</h4>
          <ul className="list-disc list-inside text-slate-600 text-sm space-y-1">
            {project.features.slice(0, 3).map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
            {project.features.length > 3 && (
              <li className="text-blue-600">+{project.features.length - 3} more</li>
            )}
          </ul>
        </div>
      )}

      {project.challenges.length > 0 && (
        <div className="mb-4">
          <h4 className="font-bold text-slate-900 mb-2">Challenges</h4>
          <ul className="list-disc list-inside text-slate-600 text-sm space-y-1">
            {project.challenges.slice(0, 3).map((challenge, idx) => (
              <li key={idx}>{challenge}</li>
            ))}
            {project.challenges.length > 3 && (
              <li className="text-blue-600">+{project.challenges.length - 3} more</li>
            )}
          </ul>
        </div>
      )}

      {project.github_url && (
        <div className="mb-4">
          <a
            href={project.github_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 flex items-center gap-2"
          >
            → View on GitHub
          </a>
        </div>
      )}

      <div className="flex gap-2 pt-4 border-t border-slate-200">
        <Link
          to="/reports"
          className="btn btn-primary flex-1 text-center"
        >
          Generate Report
        </Link>
      </div>
    </div>
  );
}

export default ProjectCard;
