import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
});

// Error handling interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// Projects API
export const projectsAPI = {
  // Get all projects
  getAllProjects: (params = {}) =>
    apiClient.get('/projects', { params }).then((res) => res.data),

  // Get single project
  getProject: (projectId) =>
    apiClient.get(`/projects/${projectId}`).then((res) => res.data),

  // Create project
  createProject: (projectData) =>
    apiClient.post('/projects', projectData).then((res) => res.data),

  // Update project
  updateProject: (projectId, projectData) =>
    apiClient.put(`/projects/${projectId}`, projectData).then((res) => res.data),

  // Delete project
  deleteProject: (projectId) =>
    apiClient.delete(`/projects/${projectId}`).then((res) => res.data),
};

// Reports API
export const reportsAPI = {
  // Generate report
  generateReport: (reportData) =>
    apiClient.post('/reports/generate', reportData).then((res) => res.data),

  // Get all reports
  getAllReports: (params = {}) =>
    apiClient.get('/reports', { params }).then((res) => res.data),

  // Get single report
  getReport: (reportId) =>
    apiClient.get(`/reports/${reportId}`).then((res) => res.data),

  // Get reports for a project
  getProjectReports: (projectId) =>
    apiClient.get(`/reports/project/${projectId}`).then((res) => res.data),

  // Delete report
  deleteReport: (reportId) =>
    apiClient.delete(`/reports/${reportId}`).then((res) => res.data),
};

// Health Check API
export const healthAPI = {
  check: () =>
    apiClient.get('/health').then((res) => res.data),
};

export default apiClient;
