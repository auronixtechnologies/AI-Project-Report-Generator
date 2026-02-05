"""
Data seeding script for end-to-end testing
This script populates the database with sample projects for testing
"""

import sys
import os
import json
from datetime import datetime

# Add the app directory to path
sys.path.insert(0, os.path.dirname(__file__))

from config.database import SessionLocal, Base, engine
from app.models import Project, ProjectStatus


def seed_database():
    """Seed the database with sample projects"""
    
    # Create all tables
    Base.metadata.create_all(bind=engine)
    
    # Create session
    db = SessionLocal()
    
    try:
        # Check if data already exists
        existing_projects = db.query(Project).count()
        if existing_projects > 0:
            print(f"Database already has {existing_projects} projects. Skipping seed...")
            return
        
        sample_projects = [
            {
                "title": "Student Complaint Management System",
                "description": "A comprehensive web application for managing student complaints in colleges with escalation levels and tracking.",
                "domain": "Web Development",
                "technologies": ["Django", "PostgreSQL", "React", "REST API"],
                "github_url": "https://github.com/user/student-complaint-system",
                "technical_details": "Built with Django backend and React frontend. Uses PostgreSQL for data persistence. Implements role-based access control.",
                "features": [
                    "Submit and track complaints",
                    "Escalation workflow",
                    "Dashboard for administrators",
                    "Email notifications",
                    "Analytics dashboard"
                ],
                "challenges": [
                    "Managing complex escalation workflows",
                    "Real-time notifications",
                    "Data encryption for sensitive information"
                ],
                "team_members": ["Alice Kumar", "Bob Singh", "Carol Patel"],
                "status": ProjectStatus.COMPLETED
            },
            {
                "title": "AI-Based Student Query Resolution System",
                "description": "A machine learning-powered chatbot that resolves student queries automatically using natural language processing.",
                "domain": "AI/ML",
                "technologies": ["Python", "FastAPI", "TensorFlow", "React", "Gemini API"],
                "github_url": "https://github.com/user/ai-query-chatbot",
                "technical_details": "Uses Gemini LLM for query understanding. FastAPI backend with TensorFlow models for intent classification.",
                "features": [
                    "Natural language query processing",
                    "Course information retrieval",
                    "Admission guidelines Q&A",
                    "Fee structure queries",
                    "Learning curve optimization"
                ],
                "challenges": [
                    "Training accurate intent classifiers",
                    "Handling edge cases and ambiguous queries",
                    "Maintaining response accuracy",
                    "Low-latency processing"
                ],
                "team_members": ["David Lee", "Eva Martinez"],
                "status": ProjectStatus.IN_PROGRESS
            },
            {
                "title": "LLM-Powered Resume Analyzer and Feedback System",
                "description": "Intelligent system that analyzes resumes using LLMs and provides actionable feedback to students.",
                "domain": "AI/ML",
                "technologies": ["Python", "FastAPI", "React", "Gemini API", "SQLAlchemy"],
                "github_url": "https://github.com/user/resume-analyzer",
                "technical_details": "Parseresumes using PDF parsing. Analyzes content with Gemini API. Provides structured feedback in JSON format.",
                "features": [
                    "Multi-format resume parsing",
                    "AI-powered content analysis",
                    "Skill gap identification",
                    "Customized recommendations",
                    "Score-based evaluation"
                ],
                "challenges": [
                    "Accurate PDF text extraction",
                    "Handling diverse resume formats",
                    "Providing meaningful feedback",
                    "Performance optimization for large files"
                ],
                "team_members": ["Frank Chen", "Grace Williams", "Henry Brown"],
                "status": ProjectStatus.COMPLETED
            },
            {
                "title": "Smart Hostel Room Allocation System",
                "description": "Automated system for intelligent room allocation in hostels based on preferences and compatibility.",
                "domain": "Web Development",
                "technologies": ["Django", "Google OR-Tools", "React", "PostgreSQL"],
                "github_url": "https://github.com/user/hostel-allocation",
                "technical_details": "Uses optimization algorithms for allocation. Django backend with complex business logic for matching criteria.",
                "features": [
                    "Student preference collection",
                    "Automated matching algorithms",
                    "Conflict resolution",
                    "Allocation visualization",
                    "Reports generation"
                ],
                "challenges": [
                    "Optimization algorithm implementation",
                    "Handling conflicting preferences",
                    "Fairness in allocation",
                    "Real-time updates"
                ],
                "team_members": ["Iris Johnson", "Jack Taylor"],
                "status": ProjectStatus.COMPLETED
            },
            {
                "title": "Automated Project Report Generator",
                "description": "Current project - generates comprehensive project reports using Gemini LLM with professional formatting.",
                "domain": "AI/ML",
                "technologies": ["FastAPI", "React", "Gemini API", "SQLAlchemy", "Tailwind CSS"],
                "github_url": "https://github.com/user/project-report-generator",
                "technical_details": "FastAPI backend with async support. React + Vite frontend. Integrates with Gemini API for intelligent report generation.",
                "features": [
                    "Multi-section report generation",
                    "Professional formatting",
                    "Tone customization",
                    "Report history tracking",
                    "Export to PDF functionality"
                ],
                "challenges": [
                    "Coordinating multiple LLM calls efficiently",
                    "Maintaining report quality and consistency",
                    "Real-time generation feedback",
                    "Database optimization for reports"
                ],
                "team_members": ["Your Name", "Team Member 2", "Team Member 3"],
                "status": ProjectStatus.IN_PROGRESS
            }
        ]
        
        # Add projects to database
        for project_data in sample_projects:
            project = Project(
                title=project_data["title"],
                description=project_data["description"],
                domain=project_data["domain"],
                technologies=json.dumps(project_data["technologies"]),
                github_url=project_data["github_url"],
                technical_details=project_data["technical_details"],
                features=json.dumps(project_data["features"]),
                challenges=json.dumps(project_data["challenges"]),
                team_members=json.dumps(project_data["team_members"]),
                status=project_data["status"]
            )
            db.add(project)
        
        db.commit()
        print(f"✅ Successfully seeded database with {len(sample_projects)} sample projects!")
        
        # Print project summary
        for i, project in enumerate(db.query(Project).all(), 1):
            print(f"{i}. {project.title} ({project.domain}) - Status: {project.status}")
        
    except Exception as e:
        db.rollback()
        print(f"❌ Error seeding database: {str(e)}")
        raise
    finally:
        db.close()


if __name__ == "__main__":
    print("🌱 Starting database seeding...")
    seed_database()
    print("✅ Database seeding completed!")
