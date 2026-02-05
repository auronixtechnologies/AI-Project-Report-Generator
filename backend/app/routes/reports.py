"""Report generation and management endpoints"""

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from config.database import get_db
from app.models import Report, Project
from app.schemas import ReportResponse, ReportCreate, ReportListResponse
from app.services import GeminiReportGenerator
from typing import List
import time
import json

# Important: Route order matters! More specific routes must come before general ones
router = APIRouter()


# SPECIFIC ROUTES FIRST
@router.post("/generate", response_model=ReportResponse)
def generate_report(
    request: ReportCreate,
    db: Session = Depends(get_db)
):
    """
    Generate a comprehensive project report using Gemini LLM
    
    Args:
        request: ReportCreate schema with project_id, tone, language
        db: Database session
    
    Returns:
        Generated report with all sections
    """
    # Verify project exists
    project = db.query(Project).filter(Project.id == request.project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    try:
        # Initialize Gemini service
        gemini_service = GeminiReportGenerator()
        
        # Prepare project data
        project_data = {
            "title": project.title,
            "description": project.description,
            "domain": project.domain,
            "technologies": json.loads(project.technologies) if project.technologies else [],
            "features": json.loads(project.features) if project.features else [],
            "challenges": json.loads(project.challenges) if project.challenges else [],
            "team_members": json.loads(project.team_members) if project.team_members else [],
            "technical_details": project.technical_details,
            "github_url": project.github_url,
        }
        
        # Generate report sections
        report_sections = gemini_service.generate_report(
            project_data,
            tone=request.tone,
            language=request.language
        )
        
        # Extract generation time
        generation_time = report_sections.pop('generation_time_seconds', 0)
        
        # Create report record
        db_report = Report(
            project_id=project.id,
            project_title=project.title,
            executive_summary=report_sections.get('executive_summary'),
            technical_analysis=report_sections.get('technical_analysis'),
            architecture_overview=report_sections.get('architecture_overview'),
            implementation_details=report_sections.get('implementation_details'),
            challenges_and_solutions=report_sections.get('challenges_and_solutions'),
            learnings_and_insights=report_sections.get('learnings_and_insights'),
            recommendations=report_sections.get('recommendations'),
            conclusion=report_sections.get('conclusion'),
            full_report=report_sections.get('full_report'),
            tone=request.tone,
            language=request.language,
            generation_time_seconds=generation_time,
            tokens_used=None,  # Gemini API doesn't return token count in basic API
        )
        
        db.add(db_report)
        db.commit()
        db.refresh(db_report)
        
        return _serialize_report(db_report)
        
    except ValueError as e:
        raise HTTPException(status_code=400, detail=f"Configuration error: {str(e)}")
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error generating report: {str(e)}")


@router.get("/project/{project_id}", response_model=List[ReportListResponse])
def get_project_reports(
    project_id: int,
    db: Session = Depends(get_db)
):
    """Get all reports for a specific project"""
    # Verify project exists
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    reports = db.query(Report).filter(Report.project_id == project_id).all()
    return [_serialize_report_list(r) for r in reports]


@router.get("/{report_id}", response_model=ReportResponse)
def get_report(
    report_id: int,
    db: Session = Depends(get_db)
):
    """Get a specific report by ID"""
    report = db.query(Report).filter(Report.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    return _serialize_report(report)


@router.delete("/{report_id}")
def delete_report(
    report_id: int,
    db: Session = Depends(get_db)
):
    """Delete a report"""
    db_report = db.query(Report).filter(Report.id == report_id).first()
    if not db_report:
        raise HTTPException(status_code=404, detail="Report not found")
    
    try:
        db.delete(db_report)
        db.commit()
        return {"message": "Report deleted successfully", "report_id": report_id}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=f"Error deleting report: {str(e)}")


# GENERAL ROUTE LAST
@router.get("", response_model=List[ReportListResponse])
def get_reports(
    project_id: int = Query(None),
    tone: str = Query(None),
    skip: int = Query(0),
    limit: int = Query(10),
    db: Session = Depends(get_db)
):
    """
    Get all reports with optional filtering
    
    Args:
        project_id: Filter by project ID
        tone: Filter by report tone
        skip: Number of records to skip
        limit: Maximum number of records to return
    
    Returns:
        List of reports
    """
    query = db.query(Report)
    
    if project_id:
        query = query.filter(Report.project_id == project_id)
    
    if tone:
        query = query.filter(Report.tone == tone)
    
    reports = query.offset(skip).limit(limit).all()
    return [_serialize_report_list(r) for r in reports]


def _serialize_report(report: Report) -> dict:
    """Convert report model to response schema"""
    return {
        "id": report.id,
        "project_id": report.project_id,
        "project_title": report.project_title,
        "executive_summary": report.executive_summary,
        "technical_analysis": report.technical_analysis,
        "architecture_overview": report.architecture_overview,
        "implementation_details": report.implementation_details,
        "challenges_and_solutions": report.challenges_and_solutions,
        "learnings_and_insights": report.learnings_and_insights,
        "recommendations": report.recommendations,
        "conclusion": report.conclusion,
        "full_report": report.full_report,
        "tone": report.tone,
        "language": report.language,
        "generation_time_seconds": report.generation_time_seconds,
        "tokens_used": report.tokens_used,
        "created_at": report.created_at,
        "updated_at": report.updated_at,
    }


def _serialize_report_list(report: Report) -> dict:
    """Convert report model to list response schema"""
    return {
        "id": report.id,
        "project_id": report.project_id,
        "project_title": report.project_title,
        "tone": report.tone,
        "language": report.language,
        "generation_time_seconds": report.generation_time_seconds,
        "created_at": report.created_at,
    }
