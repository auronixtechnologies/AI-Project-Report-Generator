import React, { useState } from 'react';

function ProjectForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    domain: '',
    technologies: [],
    github_url: '',
    technical_details: '',
    features: [],
    challenges: [],
    team_members: [],
  });
  const [currentTech, setCurrentTech] = useState('');
  const [currentFeature, setCurrentFeature] = useState('');
  const [currentChallenge, setCurrentChallenge] = useState('');
  const [currentMember, setCurrentMember] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addItem = (field, item, setter) => {
    if (item.trim()) {
      setFormData(prev => ({
        ...prev,
        [field]: [...prev[field], item.trim()]
      }));
      setter('');
    }
  };

  const removeItem = (field, index) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.domain) {
      alert('Please fill in required fields: Title and Domain');
      return;
    }
    setLoading(true);
    try {
      await onSubmit(formData);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="form-group">
          <label className="form-label">Project Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="e.g., AI-Powered Resume Analyzer"
            className="form-input"
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Domain *</label>
          <input
            type="text"
            name="domain"
            value={formData.domain}
            onChange={handleInputChange}
            placeholder="e.g., Web Development, AI/ML, Mobile"
            className="form-input"
            required
          />
        </div>
      </div>

      {/* GitHub URL */}
      <div className="form-group">
        <label className="form-label">GitHub Repository URL</label>
        <input
          type="url"
          name="github_url"
          value={formData.github_url}
          onChange={handleInputChange}
          placeholder="https://github.com/username/repository"
          className="form-input"
        />
      </div>

      {/* Description */}
      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          placeholder="Write a brief description of your project..."
          className="form-textarea"
          rows="4"
        ></textarea>
      </div>

      {/* Technical Details */}
      <div className="form-group">
        <label className="form-label">Technical Details</label>
        <textarea
          name="technical_details"
          value={formData.technical_details}
          onChange={handleInputChange}
          placeholder="Describe the technical architecture, design patterns, and implementation details..."
          className="form-textarea"
          rows="4"
        ></textarea>
      </div>

      {/* Technologies */}
      <div className="form-group">
        <label className="form-label">Technologies Used</label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={currentTech}
            onChange={(e) => setCurrentTech(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addItem('technologies', currentTech, setCurrentTech);
              }
            }}
            placeholder="Enter technology and press Enter"
            className="form-input flex-1"
          />
          <button
            type="button"
            onClick={() => addItem('technologies', currentTech, setCurrentTech)}
            className="btn btn-secondary px-4"
          >
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.technologies.map((tech, idx) => (
            <span key={idx} className="badge badge-info">
              {tech}
              <button
                type="button"
                onClick={() => removeItem('technologies', idx)}
                className="ml-2 font-bold"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="form-group">
        <label className="form-label">Key Features</label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={currentFeature}
            onChange={(e) => setCurrentFeature(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addItem('features', currentFeature, setCurrentFeature);
              }
            }}
            placeholder="Enter feature and press Enter"
            className="form-input flex-1"
          />
          <button
            type="button"
            onClick={() => addItem('features', currentFeature, setCurrentFeature)}
            className="btn btn-secondary px-4"
          >
            Add
          </button>
        </div>
        <div className="space-y-1">
          {formData.features.map((feature, idx) => (
            <div key={idx} className="flex justify-between items-center bg-slate-50 p-2 rounded">
              <span>• {feature}</span>
              <button
                type="button"
                onClick={() => removeItem('features', idx)}
                className="text-red-600 hover:text-red-800"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Challenges */}
      <div className="form-group">
        <label className="form-label">Challenges Faced</label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={currentChallenge}
            onChange={(e) => setCurrentChallenge(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addItem('challenges', currentChallenge, setCurrentChallenge);
              }
            }}
            placeholder="Enter challenge and press Enter"
            className="form-input flex-1"
          />
          <button
            type="button"
            onClick={() => addItem('challenges', currentChallenge, setCurrentChallenge)}
            className="btn btn-secondary px-4"
          >
            Add
          </button>
        </div>
        <div className="space-y-1">
          {formData.challenges.map((challenge, idx) => (
            <div key={idx} className="flex justify-between items-center bg-slate-50 p-2 rounded">
              <span>• {challenge}</span>
              <button
                type="button"
                onClick={() => removeItem('challenges', idx)}
                className="text-red-600 hover:text-red-800"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Team Members */}
      <div className="form-group">
        <label className="form-label">Team Members</label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={currentMember}
            onChange={(e) => setCurrentMember(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addItem('team_members', currentMember, setCurrentMember);
              }
            }}
            placeholder="Enter team member name and press Enter"
            className="form-input flex-1"
          />
          <button
            type="button"
            onClick={() => addItem('team_members', currentMember, setCurrentMember)}
            className="btn btn-secondary px-4"
          >
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.team_members.map((member, idx) => (
            <span key={idx} className="badge badge-success">
              {member}
              <button
                type="button"
                onClick={() => removeItem('team_members', idx)}
                className="ml-2 font-bold"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 pt-6 border-t border-slate-200">
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary flex-1 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span className="spinner w-4 h-4"></span>
              Creating...
            </>
          ) : (
            '✓ Create Project'
          )}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="btn btn-secondary flex-1"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ProjectForm;
