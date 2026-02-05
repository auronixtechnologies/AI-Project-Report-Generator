# 🤖 Automated Project Report Generator using Gemini LLM

A modern, professional application that automatically generates comprehensive project reports using Google's Gemini LLM. Perfect for college students, developers, and organizations to document and present their projects professionally.

**Version:** 1.0.0  
**Status:** Production Ready

---

## 🌟 Features

### Core Features
- **AI-Powered Report Generation** - Generate professional reports in seconds using Gemini LLM
- **Multiple Report Sections** - Executive Summary, Technical Analysis, Architecture, Implementation Details, Challenges & Solutions, Learnings, Recommendations, Conclusion
- **Project Management** - Create, manage, and organize all your projects in one place
- **Customizable Reports** - Choose report tone (Professional, Academic, Casual) and language
- **Report History** - Track all generated reports and regenerate as needed
- **Real-time Analytics** - Monitor generation time and report statistics

### Technical Features
- **FastAPI Backend** - Modern, fast Python web framework with async support
- **React 18 Frontend** - Interactive, responsive UI with Tailwind CSS
- **SQLAlchemy ORM** - Database-agnostic object-relational mapping
- **RESTful API** - Clean, well-documented API endpoints
- **CORS Support** - Proper cross-origin resource sharing configuration
- **Error Handling** - Comprehensive error management and user feedback

---

## 🏗️ Project Structure

```
AutomatedProjectReportGenerator/
├── backend/
│   ├── app/
│   │   ├── models/         # SQLAlchemy database models
│   │   ├── routes/         # API endpoint routes
│   │   ├── schemas/        # Pydantic request/response schemas
│   │   └── services/       # Business logic (Gemini LLM integration)
│   ├── config/             # Configuration and database setup
│   ├── main.py             # FastAPI application entry point
│   ├── run.py              # Server startup script
│   ├── seed_data.py        # Database seeding for testing
│   ├── requirements.txt    # Python dependencies
│   └── .env                # Environment variables
│
└── frontend/
    ├── src/
    │   ├── components/     # Reusable React components
    │   ├── pages/          # Page components
    │   ├── services/       # API client and utilities
    │   ├── App.jsx         # Main application component
    │   ├── main.jsx        # React entry point
    │   └── index.css       # Tailwind CSS + custom styles
    ├── package.json        # Node.js dependencies
    ├── vite.config.js      # Vite configuration
    ├── tailwind.config.js  # Tailwind CSS configuration
    └── index.html          # HTML entry point
```

---

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- Google Gemini API Key ([Get it here](https://ai.google.dev/))

### Backend Setup

1. **Install Python Dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

2. **Configure Environment Variables**
   ```bash
   # Edit the .env file and add your Gemini API key
   nano .env
   # Or use your favorite editor
   ```
   
   **Required:**
   ```
   GOOGLE_API_KEY=your_actual_api_key_here
   ```

3. **Seed Test Data**
   ```bash
   python seed_data.py
   ```

4. **Start Backend Server**
   ```bash
   python run.py
   ```
   
   Server will start at: `http://localhost:8000`
   API Docs: `http://localhost:8000/docs`

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   
   Frontend will start at: `http://localhost:5173`

3. **Build for Production**
   ```bash
   npm run build
   ```

---

## 📋 API Documentation

### Base URL
```
http://localhost:8000/api
```

### Key Endpoints

#### Projects
- `GET /projects` - List all projects
- `POST /projects` - Create new project
- `GET /projects/{id}` - Get specific project
- `PUT /projects/{id}` - Update project
- `DELETE /projects/{id}` - Delete project

#### Reports
- `POST /reports/generate` - Generate new report
- `GET /reports` - List all reports
- `GET /reports/{id}` - Get specific report
- `GET /reports/project/{project_id}` - Get reports for a project
- `DELETE /reports/{id}` - Delete report

#### Health
- `GET /health` - Check API health status

---

## 🔑 Environment Variables

Create a `.env` file in the backend directory with these variables:

```env
# Gemini API Configuration
GOOGLE_API_KEY=your_gemini_api_key_here

# Database
DATABASE_URL=sqlite:///./project_reports.db

# Server
SERVER_HOST=0.0.0.0
SERVER_PORT=8000
DEBUG=True

# Model
GEMINI_MODEL=gemini-2.0-flash

# CORS
CORS_ORIGINS=["http://localhost:3000", "http://localhost:5173"]

# File Upload
MAX_UPLOAD_SIZE=52428800
UPLOAD_DIR=./uploads
```

---

## 📊 Database Schema

### Projects Table
```sql
- id (Primary Key)
- title
- description
- domain
- technologies (JSON)
- status (draft, in_progress, completed, archived)
- github_url
- technical_details
- features (JSON)
- challenges (JSON)
- team_members (JSON)
- created_at
- updated_at
```

### Reports Table
```sql
- id (Primary Key)
- project_id (Foreign Key)
- project_title
- executive_summary
- technical_analysis
- architecture_overview
- implementation_details
- challenges_and_solutions
- learnings_and_insights
- recommendations
- conclusion
- full_report
- tone (professional, academic, casual)
- language (en, es, fr, de, it, pt, zh, ja)
- generation_time_seconds
- tokens_used
- created_at
- updated_at
```

---

## 🧪 Testing

### E2E Testing with Seed Data
```bash
cd backend
python seed_data.py --reset
python run.py
```

Then open the frontend and:
1. Go to Projects page - You'll see 5 sample projects
2. Navigate to Reports page
3. Generate a report for any project
4. View, download, or copy the generated report

### Sample Projects Included
1. E-Commerce Platform with AI Recommendations
2. Real-Time Collaborative Code Editor
3. AI-Powered Resume Analyzer
4. Smart Attendance Management System
5. IoT-Based Environmental Monitoring System

---

## 🛠️ Technology Stack

### Backend
- **Framework:** FastAPI 0.104.1
- **Server:** Uvicorn 0.24.0
- **Database:** SQLAlchemy 2.0.23
- **ORM:** SQLAlchemy
- **Validation:** Pydantic 2.5.0
- **LLM:** Google Generative AI (Gemini)
- **Environment:** python-dotenv 1.0.0

### Frontend
- **Framework:** React 18.2.0
- **Build Tool:** Vite 5.0.0
- **Routing:** React Router 6.17.0
- **HTTP Client:** Axios 1.6.0
- **Styling:** Tailwind CSS 3.3.5
- **Node Version:** 16+

---

## 📝 Usage Examples

### Creating a Project
```javascript
const response = await projectsAPI.createProject({
  title: "My AI Project",
  description: "An amazing AI application...",
  domain: "AI/ML",
  technologies: ["Python", "TensorFlow", "FastAPI"],
  github_url: "https://github.com/user/project",
  features: ["Feature 1", "Feature 2"],
  challenges: ["Challenge 1"],
  team_members: ["John Doe", "Jane Smith"]
});
```

### Generating a Report
```javascript
const report = await reportsAPI.generateReport({
  project_id: 1,
  tone: "professional",
  language: "en"
});
```

---

## 🎓 For College Students

This application is perfect for:
- **College Projects Documentation** - Automatically generate professional reports from project details
- **Portfolio Building** - Create impressive portfolio pieces with AI-generated content
- **Semester Projects** - Document your work professionally in minutes
- **Project Presentations** - Use reports as talking points for presentations
- **Internship Applications** - Showcase polished project documentation
- **Learning** - Learn how to build full-stack applications with modern technologies

---

## 🚨 Important Notes

1. **API Key Security**
   - Never commit your `.env` file with API key
   - Add `.env` to `.gitignore`
   - Use strong, unique API keys

2. **Rate Limiting**
   - Be aware of Gemini API rate limits
   - Consider implementing request batching for multiple reports

3. **Production Deployment**
   - Set `DEBUG=False` in production
   - Use PostgreSQL instead of SQLite for production
   - Configure proper CORS origins
   - Use environment secrets for API keys

4. **Backup**
   - Regularly backup your `project_reports.db` file
   - Or configure PostgreSQL with proper backups

---

## 🤝 Contributing

This is a college project designed for learning purposes. Feel free to:
- Extend functionality
- Add new features
- Improve the UI/UX
- Optimize performance
- Fix bugs

---

## 📄 License

This project is available for educational and personal use. Please refer to the LICENSE file for details.

---

## 🔗 Links

- **Gemini API Documentation:** https://ai.google.dev/
- **FastAPI Documentation:** https://fastapi.tiangolo.com/
- **React Documentation:** https://react.dev/
- **Tailwind CSS:** https://tailwindcss.com/

---

## 💡 Tips for Best Results

1. **Detailed Project Information** - Provide comprehensive project details for better reports
2. **Professional Tone** - Use "professional" tone for academic/formal contexts
3. **Recent Projects** - Ensure all project data is up-to-date
4. **Multiple Generates** - Generate multiple times with different tones to compare
5. **Customize Sections** - Use report viewer to focus on specific sections

---

## ⚠️ Troubleshooting

### Backend Issues

**Error: "GOOGLE_API_KEY is not set"**
- Ensure `.env` file exists
- Check if `GOOGLE_API_KEY` is properly set
- Restart the server after changing `.env`

**Error: "Connection refused" on frontend**
- Ensure backend is running on port 8000
- Check firewall settings
- Verify CORS configuration

### Frontend Issues

**Blank page or 404 errors**
- Check if `npm install` completed successfully
- Clear browser cache
- Check browser console for errors

**API calls failing**
- Check backend server status
- Verify API endpoint URLs in `src/services/api.js`
- Check browser network tab for actual requests

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review API documentation at `/docs`
3. Check browser developer tools (F12)
4. Review server console logs

---

**Built with ❤️ for college students and developers**

*Last Updated: 2024*
