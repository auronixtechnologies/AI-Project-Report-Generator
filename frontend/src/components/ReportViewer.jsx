import React, { useState } from 'react';

function ReportViewer({ report, onDelete }) {
  const [activeTab, setActiveTab] = useState('executive_summary');
  const [expanded, setExpanded] = useState(false);

  const sections = [
    { id: 'executive_summary', label: '📋 Executive Summary' },
    { id: 'technical_analysis', label: '🔧 Technical Analysis' },
    { id: 'architecture_overview', label: '🏗️ Architecture' },
    { id: 'implementation_details', label: '💻 Implementation' },
    { id: 'challenges_and_solutions', label: '⚙️ Challenges & Solutions' },
    { id: 'learnings_and_insights', label: '💡 Learnings & Insights' },
    { id: 'recommendations', label: '🎯 Recommendations' },
    { id: 'conclusion', label: '✅ Conclusion' },
  ];

  const downloadReport = () => {
    const element = document.createElement('a');
    const file = new Blob([report.full_report || 'Report content not available'], {
      type: 'text/plain',
    });
    element.href = URL.createObjectURL(file);
    element.download = `${report.project_title}_Report.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(report.full_report || '');
    alert('Report copied to clipboard!');
  };

  return (
    <div className="card">
      {/* Header */}
      <div className="flex justify-between items-start mb-6 pb-6 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            {report.project_title}
          </h2>
          <div className="flex gap-2 flex-wrap">
            <span className="badge badge-info">{report.tone}</span>
            <span className="badge badge-success">{report.language.toUpperCase()}</span>
            <span className="text-xs text-slate-500">
              {new Date(report.created_at).toLocaleDateString()} at{' '}
              {new Date(report.created_at).toLocaleTimeString()}
            </span>
          </div>
        </div>
        <button
          onClick={() => onDelete(report.id)}
          className="text-red-600 hover:text-red-800 text-2xl"
          title="Delete report"
        >
          ×
        </button>
      </div>

      {/* Stats & Actions */}
      <div className="grid md:grid-cols-3 gap-4 mb-6 pb-6 border-b border-slate-200">
        <div className="card bg-slate-50">
          <div className="text-2xl font-bold text-blue-600">
            {report.generation_time_seconds?.toFixed(2)}s
          </div>
          <div className="text-sm text-slate-600">Generation Time</div>
        </div>
        <div className="col-span-2 flex gap-2">
          <button
            onClick={downloadReport}
            className="btn btn-success flex-1 flex items-center justify-center gap-2"
            title="Download report as text file"
          >
            ⬇️ Download
          </button>
          <button
            onClick={copyToClipboard}
            className="btn btn-primary flex-1 flex items-center justify-center gap-2"
            title="Copy to clipboard"
          >
            📋 Copy
          </button>
          <button
            onClick={() => setExpanded(!expanded)}
            className="btn btn-secondary px-4"
            title={expanded ? 'Collapse full report' : 'Expand full report'}
          >
            {expanded ? '−' : '+'}
          </button>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2 mb-4">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => setActiveTab(section.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === section.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              disabled={!report[section.id]}
            >
              {section.label}
            </button>
          ))}
        </div>

        {/* Section Content */}
        <div className="bg-slate-50 rounded-lg p-6 min-h-[300px] max-h-[500px] overflow-y-auto">
          {report[activeTab] ? (
            <div className="prose prose-sm max-w-none">
              <p className="text-slate-800 whitespace-pre-wrap leading-relaxed">
                {report[activeTab]}
              </p>
            </div>
          ) : (
            <p className="text-slate-500 italic">This section is not available.</p>
          )}
        </div>
      </div>

      {/* Full Report Section */}
      {expanded && report.full_report && (
        <div className="mb-6 pb-6 border-t border-slate-200">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Full Report</h3>
          <div className="bg-slate-50 rounded-lg p-6 max-h-[600px] overflow-y-auto">
            <pre className="text-sm text-slate-800 whitespace-pre-wrap font-mono leading-relaxed">
              {report.full_report}
            </pre>
          </div>
        </div>
      )}

      {/* Report Info */}
      <div className="pt-6 border-t border-slate-200">
        <p className="text-xs text-slate-500">
          Report generated on{' '}
          <strong>{new Date(report.created_at).toLocaleString()}</strong>
          {report.generation_time_seconds && (
            <> in <strong>{report.generation_time_seconds.toFixed(2)}s</strong></>
          )}
        </p>
      </div>
    </div>
  );
}

export default ReportViewer;
