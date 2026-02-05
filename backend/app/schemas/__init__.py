"""
Pydantic schemas for request/response validation
"""

from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime


# Project Schemas
class ProjectCreate(BaseModel):
    """Schema for creating a project"""
    title: str = Field(..., min_length=1, max_length=255)
    description: Optional[str] = None
    domain: str = Field(..., min_length=1, max_length=100)
    technologies: Optional[List[str]] = None
    github_url: Optional[str] = None
    technical_details: Optional[str] = None
    features: Optional[List[str]] = None
    challenges: Optional[List[str]] = None
    team_members: Optional[List[str]] = None


class ProjectUpdate(BaseModel):
    """Schema for updating a project"""
    title: Optional[str] = Field(None, max_length=255)
    description: Optional[str] = None
    domain: Optional[str] = Field(None, max_length=100)
    technologies: Optional[List[str]] = None
    github_url: Optional[str] = None
    technical_details: Optional[str] = None
    features: Optional[List[str]] = None
    challenges: Optional[List[str]] = None
    team_members: Optional[List[str]] = None
    status: Optional[str] = None


class ProjectResponse(BaseModel):
    """Schema for project response"""
    id: int
    title: str
    description: Optional[str]
    domain: str
    technologies: Optional[List[str]]
    status: str
    github_url: Optional[str]
    technical_details: Optional[str]
    features: Optional[List[str]]
    challenges: Optional[List[str]]
    team_members: Optional[List[str]]
    created_at: datetime
    updated_at: Optional[datetime]
    
    class Config:
        from_attributes = True


# Report Schemas
class ReportCreate(BaseModel):
    """Schema for creating a report"""
    project_id: int
    tone: Optional[str] = Field("professional", max_length=50)
    language: Optional[str] = Field("en", max_length=20)


class ReportResponse(BaseModel):
    """Schema for report response"""
    id: int
    project_id: int
    project_title: str
    executive_summary: Optional[str]
    technical_analysis: Optional[str]
    architecture_overview: Optional[str]
    implementation_details: Optional[str]
    challenges_and_solutions: Optional[str]
    learnings_and_insights: Optional[str]
    recommendations: Optional[str]
    conclusion: Optional[str]
    full_report: Optional[str]
    tone: str
    language: str
    generation_time_seconds: Optional[float]
    tokens_used: Optional[int]
    created_at: datetime
    updated_at: Optional[datetime]
    
    class Config:
        from_attributes = True


class ReportListResponse(BaseModel):
    """Schema for report list response"""
    id: int
    project_id: int
    project_title: str
    tone: str
    language: str
    generation_time_seconds: Optional[float]
    created_at: datetime
    
    class Config:
        from_attributes = True


# Status Schemas
class HealthResponse(BaseModel):
    """Schema for health check response"""
    status: str
    message: str
    version: str


class ErrorResponse(BaseModel):
    """Schema for error response"""
    detail: str
    status_code: int
