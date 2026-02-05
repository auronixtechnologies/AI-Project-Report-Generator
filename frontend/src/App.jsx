import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Reports from './pages/Reports';
import { healthAPI } from './services/api';

function App() {
  const [isHealthy, setIsHealthy] = useState(null);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    // Check backend health
    const checkHealth = async () => {
      try {
        const response = await healthAPI.check();
        setIsHealthy(response.status === 'healthy');
      } catch (error) {
        console.error('Backend health check failed:', error);
        setIsHealthy(false);
      }
    };

    checkHealth();
    const interval = setInterval(checkHealth, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = () => {
    if (isHealthy === null) return 'bg-gray-300';
    return isHealthy ? 'bg-green-500' : 'bg-red-500';
  };

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50">
        {/* Navigation Bar */}
        <nav className="sticky top-0 z-50 bg-white shadow-md border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <Link
                to="/"
                className="flex items-center gap-3 font-bold text-2xl text-blue-600 hover:text-blue-700 transition-colors"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center text-white font-bold">
                  AR
                </div>
                <span className="hidden sm:inline">Report Generator</span>
              </Link>

              {/* Desktop Menu */}
              <div className="hidden md:flex items-center gap-8">
                <Link
                  to="/"
                  className="text-slate-700 hover:text-blue-600 font-medium transition-colors"
                >
                  Home
                </Link>
                <Link
                  to="/projects"
                  className="text-slate-700 hover:text-blue-600 font-medium transition-colors"
                >
                  Projects
                </Link>
                <Link
                  to="/reports"
                  className="text-slate-700 hover:text-blue-600 font-medium transition-colors"
                >
                  Reports
                </Link>
              </div>

              {/* Status Indicator */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${getStatusColor()} animate-pulse`}
                    title={isHealthy ? 'Backend online' : 'Backend offline'}
                  ></div>
                  <span className="hidden sm:inline text-sm text-slate-600">
                    {isHealthy === null ? 'Checking...' : isHealthy ? 'Online' : 'Offline'}
                  </span>
                </div>

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Mobile Menu */}
            {showMenu && (
              <div className="md:hidden mt-4 pb-4 border-t border-slate-200 pt-4 space-y-2">
                <Link
                  to="/"
                  className="block text-slate-700 hover:text-blue-600 py-2"
                  onClick={() => setShowMenu(false)}
                >
                  Home
                </Link>
                <Link
                  to="/projects"
                  className="block text-slate-700 hover:text-blue-600 py-2"
                  onClick={() => setShowMenu(false)}
                >
                  Projects
                </Link>
                <Link
                  to="/reports"
                  className="block text-slate-700 hover:text-blue-600 py-2"
                  onClick={() => setShowMenu(false)}
                >
                  Reports
                </Link>
              </div>
            )}
          </div>
        </nav>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          {!isHealthy && isHealthy !== null && (
            <div className="alert alert-error mb-6">
              <strong>Backend Offline:</strong> The API server is not responding. Please ensure the backend is running on port 8000.
            </div>
          )}

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-slate-800 text-white mt-12 py-6">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sm text-slate-400">
              © 2024 Automated Project Report Generator | Powered by Gemini LLM
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
