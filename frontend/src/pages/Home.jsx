import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="py-12 md:py-24">
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
            Automated Project Report Generator
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Generate comprehensive, professional project reports in seconds using advanced Gemini LLM. Perfect for college projects, portfolio documentation, and technical documentation.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/projects"
              className="btn btn-primary text-lg px-8 py-3"
            >
              Get Started →
            </Link>
            <Link
              to="/reports"
              className="btn btn-secondary text-lg px-8 py-3"
            >
              View Reports
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-6 py-12">
        <FeatureCard
          icon="⚡"
          title="Fast Generation"
          description="Generate comprehensive reports in seconds using Gemini LLM technology."
        />
        <FeatureCard
          icon="✨"
          title="Professional Quality"
          description="Get professional-grade reports with proper formatting and structure."
        />
        <FeatureCard
          icon="🎯"
          title="Customizable"
          description="Choose report tone, language, and sections to match your needs."
        />
        <FeatureCard
          icon="📊"
          title="Multiple Sections"
          description="Executive summary, technical analysis, recommendations, and more."
        />
        <FeatureCard
          icon="📁"
          title="Project Management"
          description="Organize and manage all your projects in one place."
        />
        <FeatureCard
          icon="🔍"
          title="Report History"
          description="Track all generated reports and regenerate as needed."
        />
      </section>

      {/* How It Works Section */}
      <section className="py-12 bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">
          How It Works
        </h2>
        <div className="grid md:grid-cols-4 gap-6">
          <StepCard
            number="1"
            title="Create Project"
            description="Add details about your project including technologies, challenges, and features."
          />
          <StepCard
            number="2"
            title="Configure Report"
            description="Choose the tone (professional/academic/casual) and language for your report."
          />
          <StepCard
            number="3"
            title="Generate Report"
            description="Click generate and let Gemini LLM create your comprehensive report."
          />
          <StepCard
            number="4"
            title="Download & Share"
            description="View, edit, and download your professional report instantly."
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl text-white text-center space-y-6">
        <h2 className="text-3xl font-bold">Ready to Generate Your First Report?</h2>
        <p className="text-lg opacity-90 max-w-2xl mx-auto">
          Create a project now and let Gemini LLM help you document your work professionally.
        </p>
        <Link
          to="/projects"
          className="inline-block btn bg-white text-blue-600 hover:bg-slate-100 px-8 py-3 font-bold text-lg"
        >
          Start Now →
        </Link>
      </section>

      {/* Tech Stack */}
      <section className="py-12">
        <h2 className="text-3xl font-bold text-center mb-8 text-slate-900">
          Built With Modern Technology
        </h2>
        <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          <TechBadge name="FastAPI" description="Modern Python web framework" />
          <TechBadge name="React 18" description="UI library for frontend" />
          <TechBadge name="Gemini LLM" description="Google's advanced language model" />
          <TechBadge name="Tailwind CSS" description="Utility-first CSS framework" />
          <TechBadge name="SQLAlchemy" description="Python ORM for database" />
          <TechBadge name="Axios" description="HTTP client for API calls" />
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="card hover:shadow-xl transform hover:-translate-y-1 transition-all">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600">{description}</p>
    </div>
  );
}

function StepCard({ number, title, description }) {
  return (
    <div className="relative">
      <div className="flex flex-col items-center text-center">
        <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-4">
          {number}
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-600 text-sm">{description}</p>
      </div>
    </div>
  );
}

function TechBadge({ name, description }) {
  return (
    <div className="card">
      <div className="font-bold text-blue-600">{name}</div>
      <div className="text-sm text-slate-600">{description}</div>
    </div>
  );
}

export default Home;
