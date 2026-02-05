"""
Service for Gemini LLM integration and report generation
"""

import google.generativeai as genai
from config.settings import settings
import time
from typing import Dict, Any
import json


class GeminiReportGenerator:
    """Service to generate reports using Gemini LLM"""
    
    def __init__(self):
        """Initialize Gemini client"""
        if not settings.google_api_key:
            raise ValueError("GOOGLE_API_KEY is not set in environment variables")
        
        genai.configure(api_key=settings.google_api_key)
        self.model = genai.GenerativeModel(settings.gemini_model)
    
    def generate_report(
        self,
        project_data: Dict[str, Any],
        tone: str = "professional",
        language: str = "en"
    ) -> Dict[str, Any]:
        """
        Generate a comprehensive project report using Gemini LLM
        
        Args:
            project_data: Dictionary containing project information
            tone: Tone of the report (professional, casual, academic)
            language: Language of the report (currently supports 'en')
        
        Returns:
            Dictionary containing generated report sections
        """
        start_time = time.time()
        
        # Prepare project context
        project_context = self._prepare_context(project_data)
        
        # Generate each section
        sections = {}
        
        try:
            sections['executive_summary'] = self._generate_section(
                "executive_summary",
                project_context,
                tone,
                language
            )
            
            sections['technical_analysis'] = self._generate_section(
                "technical_analysis",
                project_context,
                tone,
                language
            )
            
            sections['architecture_overview'] = self._generate_section(
                "architecture_overview",
                project_context,
                tone,
                language
            )
            
            sections['implementation_details'] = self._generate_section(
                "implementation_details",
                project_context,
                tone,
                language
            )
            
            sections['challenges_and_solutions'] = self._generate_section(
                "challenges_and_solutions",
                project_context,
                tone,
                language
            )
            
            sections['learnings_and_insights'] = self._generate_section(
                "learnings_and_insights",
                project_context,
                tone,
                language
            )
            
            sections['recommendations'] = self._generate_section(
                "recommendations",
                project_context,
                tone,
                language
            )
            
            sections['conclusion'] = self._generate_section(
                "conclusion",
                project_context,
                tone,
                language
            )
            
            # Generate full report
            full_report = self._generate_full_report(sections, project_data, tone)
            sections['full_report'] = full_report
            
            generation_time = time.time() - start_time
            sections['generation_time_seconds'] = generation_time
            
            return sections
            
        except Exception as e:
            raise Exception(f"Error generating report: {str(e)}")
    
    def _prepare_context(self, project_data: Dict[str, Any]) -> str:
        """Prepare project context as a formatted string"""
        context = f"""
PROJECT INFORMATION:
Title: {project_data.get('title', 'N/A')}
Domain: {project_data.get('domain', 'N/A')}
Description: {project_data.get('description', 'N/A')}

TECHNOLOGIES: {', '.join(project_data.get('technologies', []))}

FEATURES:
{self._format_list(project_data.get('features', []))}

CHALLENGES FACED:
{self._format_list(project_data.get('challenges', []))}

TEAM MEMBERS: {', '.join(project_data.get('team_members', []))}

TECHNICAL DETAILS:
{project_data.get('technical_details', 'N/A')}

GITHUB REPOSITORY: {project_data.get('github_url', 'N/A')}
"""
        return context
    
    def _format_list(self, items: list) -> str:
        """Format list items for context"""
        if not items:
            return "Not specified"
        return "\n".join([f"- {item}" for item in items])
    
    def _generate_section(
        self,
        section_type: str,
        project_context: str,
        tone: str,
        language: str
    ) -> str:
        """Generate a specific section of the report"""
        
        prompts = {
            "executive_summary": f"""Based on the following project information, write a concise executive summary (150-200 words) in {tone} tone. The summary should highlight the key aspects, objectives, and value of the project.

{project_context}

Write the executive summary:""",
            
            "technical_analysis": f"""Based on the following project information, write a technical analysis (200-300 words) discussing the technologies used, their suitability, and technical challenges.

{project_context}

Write the technical analysis:""",
            
            "architecture_overview": f"""Based on the following project information, write an overview of the project architecture (200-250 words) including system design, components, and how they interact.

{project_context}

Write the architecture overview:""",
            
            "implementation_details": f"""Based on the following project information, write detailed implementation notes (250-300 words) covering the development process, methodology, and important implementation decisions.

{project_context}

Write the implementation details:""",
            
            "challenges_and_solutions": f"""Based on the following project information, elaborate on the challenges faced and the solutions implemented (200-300 words). Focus on technical and non-technical challenges.

{project_context}

Write about the challenges and solutions:""",
            
            "learnings_and_insights": f"""Based on the following project information, write about learnings and key insights (150-200 words) gained from developing this project, including lessons learned and best practices discovered.

{project_context}

Write the learnings and insights:""",
            
            "recommendations": f"""Based on the following project information, provide recommendations (150-200 words) for future improvements, scalability, and potential enhancements to the project.

{project_context}

Write the recommendations:""",
            
            "conclusion": f"""Based on the following project information, write a conclusion (100-150 words) summarizing the project's impact, outcomes, and future prospects.

{project_context}

Write the conclusion:"""
        }
        
        prompt = prompts.get(section_type, "")
        
        try:
            response = self.model.generate_content(prompt)
            return response.text if response else ""
        except Exception as e:
            return f"Error generating {section_type}: {str(e)}"
    
    def _generate_full_report(
        self,
        sections: Dict[str, str],
        project_data: Dict[str, Any],
        tone: str
    ) -> str:
        """Combine all sections into a full formatted report"""
        
        report = f"""
{'='*80}
AUTOMATED PROJECT REPORT
{'='*80}

PROJECT: {project_data.get('title', 'N/A')}
DOMAIN: {project_data.get('domain', 'N/A')}
GENERATED WITH: Gemini LLM (Automated Report Generator)
TONE: {tone}

{'='*80}

TABLE OF CONTENTS
1. Executive Summary
2. Technical Analysis
3. Architecture Overview
4. Implementation Details
5. Challenges and Solutions
6. Learnings and Insights
7. Recommendations
8. Conclusion

{'='*80}

1. EXECUTIVE SUMMARY
{'-'*80}
{sections.get('executive_summary', 'N/A')}

2. TECHNICAL ANALYSIS
{'-'*80}
{sections.get('technical_analysis', 'N/A')}

3. ARCHITECTURE OVERVIEW
{'-'*80}
{sections.get('architecture_overview', 'N/A')}

4. IMPLEMENTATION DETAILS
{'-'*80}
{sections.get('implementation_details', 'N/A')}

5. CHALLENGES AND SOLUTIONS
{'-'*80}
{sections.get('challenges_and_solutions', 'N/A')}

6. LEARNINGS AND INSIGHTS
{'-'*80}
{sections.get('learnings_and_insights', 'N/A')}

7. RECOMMENDATIONS
{'-'*80}
{sections.get('recommendations', 'N/A')}

8. CONCLUSION
{'-'*80}
{sections.get('conclusion', 'N/A')}

{'='*80}
END OF REPORT
{'='*80}
"""
        return report
