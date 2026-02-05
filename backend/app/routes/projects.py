"""Project management endpoints"""

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from config.database import get_db
from app.models import Project
from app.schemas import ProjectCreate, ProjectUpdate, ProjectResponse
from typing import List
import json

router = APIRouter()


@router.post("", response_model=ProjectResponse)
def create_project(
    project: ProjectCreate,
    db: Session = Depends(get_db)
):
    """Create a new project"""
    try:
        db_project = Project(
            title=project.title,
            description=project.description,
            domain=project.domain,
            technologies=json.dumps(project.technologies) if project.technologies else None,
            github_url=project.github_url,
            technical_details=project.technical_details,
            features=json.dumps(project.features) if project.features else None,
            challenges=json.dumps(project.challenges) if project.challenges else None,
            team_members=json.dumps(project.team_members) if project.team_members else None,
        )
        db.add(db_project)
        db.commit()
        db.refresh(db_project)
        return _serialize_project(db_project)
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=f"Error creating project: {str(e)}")


@router.get("", response_model=List[ProjectResponse])
def get_projects(
    domain: str = Query(None),
    status: str = Query(None),
    skip: int = Query(0),
    limit: int = Query(10),
    db: Session = Depends(get_db)
):
    """Get all projects with optional filtering"""
    query = db.query(Project)
    
    if domain:
        query = query.filter(Project.domain.ilike(f"%{domain}%"))
    
    if status:
        query = query.filter(Project.status == status)
    
    projects = query.offset(skip).limit(limit).all()
    return [_serialize_project(p) for p in projects]


@router.get("/{project_id}", response_model=ProjectResponse)
def get_project(
    project_id: int,
    db: Session = Depends(get_db)
):
    """Get a specific project by ID"""
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return _serialize_project(project)


@router.put("/{project_id}", response_model=ProjectResponse)
def update_project(
    project_id: int,
    project_update: ProjectUpdate,
    db: Session = Depends(get_db)
):
    """Update a project"""
    db_project = db.query(Project).filter(Project.id == project_id).first()
    if not db_project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    try:
        update_data = project_update.dict(exclude_unset=True)
        
        for key, value in update_data.items():
            if key in ["technologies", "features", "challenges", "team_members"]:
                if value is not None:
                    setattr(db_project, key, json.dumps(value))
            else:
                setattr(db_project, key, value)
        
        db.commit()
        db.refresh(db_project)
        return _serialize_project(db_project)
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=f"Error updating project: {str(e)}")


@router.delete("/{project_id}")
def delete_project(
    project_id: int,
    db: Session = Depends(get_db)
):
    """Delete a project"""
    db_project = db.query(Project).filter(Project.id == project_id).first()
    if not db_project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    try:
        db.delete(db_project)
        db.commit()
        return {"message": "Project deleted successfully"}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=f"Error deleting project: {str(e)}")


def _serialize_project(project: Project) -> dict:
    """Convert project model to schema"""
    return {
        "id": project.id,
        "title": project.title,
        "description": project.description,
        "domain": project.domain,
        "technologies": json.loads(project.technologies) if project.technologies else [],
        "status": project.status,
        "github_url": project.github_url,
        "technical_details": project.technical_details,
        "features": json.loads(project.features) if project.features else [],
        "challenges": json.loads(project.challenges) if project.challenges else [],
        "team_members": json.loads(project.team_members) if project.team_members else [],
        "created_at": project.created_at,
        "updated_at": project.updated_at,
    }
