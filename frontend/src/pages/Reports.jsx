import React, { useState, useEffect } from 'react';
import { reportsAPI, projectsAPI } from '../services/api';
import ReportGenerator from '../components/ReportGenerator';
import ReportViewer from '../components/ReportViewer';

function Reports() {
  const [reports, setReports] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [selectedReport, setSelectedReport] = useState(null);
  const [showGenerator, setShowGenerator] = useState(false);

  useEffect(() => {
    fetchReports();
    fetchProjects();
  }, []);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const data = await reportsAPI.getAllReports();
      setReports(Array.isArray(data) ? data : []);
    } catch (err) {
      setError('Failed to load reports. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchProjects = async () => {
    try {
      const data = await projectsAPI.getAllProjects();
      setProjects(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load projects:', err);
    }
  };

  const handleGenerateReport = async (formData) => {
    setGenerating(true);
    setError(null);
    try {
      const newReport = await reportsAPI.generateReport(formData);
      setSuccess('Report generated successfully!');
      setShowGenerator(false);
      fetchReports();
      setTimeout(() => setSuccess(null), 5000);
    } catch (err) {
      setError('Failed to generate report. Please ensure your API key is configured.');
      console.error(err);
    } finally {
      setGenerating(false);
    }
  };

  const handleReportSelect = async (report) => {
    setLoading(true);
    try {
      // Fetch full report details with all content sections
      const fullReport = await reportsAPI.getReport(report.id);
      setSelectedReport(fullReport);
    } catch (err) {
      setError('Failed to load report details. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReport = async (reportId) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      try {
        await reportsAPI.deleteReport(reportId);
        setSuccess('Report deleted successfully!');
        if (selectedReport?.id === reportId) {
          setSelectedReport(null);
        }
        fetchReports();
        setTimeout(() => setSuccess(null), 5000);
      } catch (err) {
        setError('Failed to delete report. Please try again.');
        console.error(err);
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Generated Reports</h1>
          <p className="text-slate-600">View and manage all generated project reports</p>
        </div>
        {projects.length > 0 && (
          <button
            onClick={() => setShowGenerator(!showGenerator)}
            className="btn btn-primary text-lg px-6 py-2"
          >
            {showGenerator ? '✕ Cancel' : '⚡ Generate Report'}
          </button>
        )}
      </div>

      {/* Alerts */}
      {error && (
        <div className="alert alert-error">
          {error}
          <button onClick={() => setError(null)} className="ml-2 underline font-bold">
            Dismiss
          </button>
        </div>
      )}
      {success && (
        <div className="alert alert-success">
          {success}
        </div>
      )}

      {/* Generator Form */}
      {showGenerator && (
        <div className="card">
          <h2 className="card-header">Generate New Report</h2>
          {projects.length === 0 ? (
            <p className="text-slate-600 mb-4">
              Please create a project first before generating a report.
            </p>
          ) : (
            <ReportGenerator
              projects={projects}
              onSubmit={handleGenerateReport}
              loading={generating}
              onCancel={() => setShowGenerator(false)}
            />
          )}
        </div>
      )}

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Reports List */}
        <div className="lg:col-span-1">
          <div className="card">
            <h2 className="card-header">Reports ({reports.length})</h2>
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="spinner"></div>
              </div>
            ) : reports.length === 0 ? (
              <p className="text-slate-600 text-center py-8">
                No reports yet. Create a project and generate your first report!
              </p>
            ) : (
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {reports.map(report => (
                  <div
                    key={report.id}
                    onClick={() => handleReportSelect(report)}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedReport?.id === report.id
                        ? 'bg-blue-100 border-2 border-blue-500'
                        : 'bg-slate-50 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    <div className="font-bold text-sm text-slate-900">
                      {report.project_title}
                    </div>
                    <div className="text-xs text-slate-600 mt-1">
                      <span className="badge badge-info">{report.tone}</span>
                      <span className="text-xs text-slate-500 ml-2">
                        {new Date(report.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Report Viewer */}
        <div className="lg:col-span-2">
          {selectedReport ? (
            <ReportViewer
              report={selectedReport}
              onDelete={handleDeleteReport}
            />
          ) : (
            <div className="card flex items-center justify-center min-h-[600px]">
              <div className="text-center">
                <div className="text-6xl mb-4">📄</div>
                <p className="text-slate-600">Select a report to view details</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Reports;
