import React, { useState } from 'react';

function ReportGenerator({ projects, onSubmit, loading, onCancel }) {
  const [formData, setFormData] = useState({
    project_id: '',
    tone: 'professional',
    language: 'en',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'project_id' ? parseInt(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.project_id) {
      alert('Please select a project');
      return;
    }
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Project Selection */}
      <div className="form-group">
        <label className="form-label">Select Project *</label>
        <select
          name="project_id"
          value={formData.project_id}
          onChange={handleChange}
          className="form-select"
          required
        >
          <option value="">-- Choose a project --</option>
          {projects.map(project => (
            <option key={project.id} value={project.id}>
              {project.title} ({project.domain})
            </option>
          ))}
        </select>
        <p className="text-xs text-slate-500 mt-2">
          Select the project you want to generate a report for
        </p>
      </div>

      {/* Tone Selection */}
      <div className="form-group">
        <label className="form-label">Report Tone</label>
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: 'professional', label: '💼 Professional', desc: 'Formal and structured' },
            { value: 'academic', label: '📚 Academic', desc: 'Research-oriented' },
            { value: 'casual', label: '💬 Casual', desc: 'Friendly and approachable' },
          ].map(tone => (
            <label
              key={tone.value}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                formData.tone === tone.value
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-slate-300 hover:border-slate-400'
              }`}
            >
              <input
                type="radio"
                name="tone"
                value={tone.value}
                checked={formData.tone === tone.value}
                onChange={handleChange}
                className="mr-2"
              />
              <div className="font-bold text-sm">{tone.label}</div>
              <div className="text-xs text-slate-600">{tone.desc}</div>
            </label>
          ))}
        </div>
      </div>

      {/* Language Selection */}
      <div className="form-group">
        <label className="form-label">Language</label>
        <select
          name="language"
          value={formData.language}
          onChange={handleChange}
          className="form-select"
        >
          <option value="en">English</option>
          <option value="es">Spanish (Español)</option>
          <option value="fr">French (Français)</option>
          <option value="de">German (Deutsch)</option>
          <option value="it">Italian (Italiano)</option>
          <option value="pt">Portuguese (Português)</option>
          <option value="zh">Chinese (中文)</option>
          <option value="ja">Japanese (日本語)</option>
        </select>
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="text-sm text-blue-800">
          <p className="font-bold mb-2">✨ Report will include:</p>
          <ul className="list-disc list-inside space-y-1 text-xs">
            <li>Executive Summary</li>
            <li>Technical Analysis</li>
            <li>Architecture Overview</li>
            <li>Implementation Details</li>
            <li>Challenges & Solutions</li>
            <li>Learnings & Insights</li>
            <li>Recommendations</li>
            <li>Conclusion</li>
          </ul>
        </div>
      </div>

      {/* Submit Buttons */}
      <div className="flex gap-4 pt-6 border-t border-slate-200">
        <button
          type="submit"
          disabled={loading || !formData.project_id}
          className="btn btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <span className="spinner w-4 h-4"></span>
              Generating Report...
            </>
          ) : (
            '⚡ Generate Report'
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

      {loading && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800 text-center">
            Please wait while we generate your report using Gemini LLM...
          </p>
        </div>
      )}
    </form>
  );
}

export default ReportGenerator;
