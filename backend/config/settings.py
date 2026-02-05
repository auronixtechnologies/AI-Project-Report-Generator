"""
Application settings and configuration
"""

from pydantic_settings import BaseSettings
from typing import List
import os
from dotenv import load_dotenv

load_dotenv()


class Settings(BaseSettings):
    """Application settings"""
    
    # API Configuration
    app_name: str = "Automated Project Report Generator"
    debug: bool = os.getenv("DEBUG", "True").lower() == "true"
    
    # Server Configuration
    server_host: str = os.getenv("SERVER_HOST", "0.0.0.0")
    server_port: int = int(os.getenv("SERVER_PORT", "8000"))
    
    # Database Configuration
    database_url: str = os.getenv("DATABASE_URL", "sqlite:///./project_reports.db")
    
    # Gemini API Configuration
    google_api_key: str = os.getenv("GOOGLE_API_KEY", "")
    gemini_model: str = "gemini-2.0-flash"
    
    # CORS Configuration
    cors_origins: List[str] = [
        "http://localhost:3000",
        "http://localhost:5173",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:5173",
    ]
    
    # File Upload Configuration
    max_upload_size: int = int(os.getenv("MAX_UPLOAD_SIZE", "52428800"))  # 50MB
    upload_dir: str = os.getenv("UPLOAD_DIR", "./uploads")
    allowed_extensions: List[str] = ["pdf", "docx", "txt", "md", "json"]
    
    class Config:
        env_file = ".env"
        case_sensitive = False


settings = Settings()
