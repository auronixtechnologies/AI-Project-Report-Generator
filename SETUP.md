# 📚 Setup Guide - Automated Project Report Generator

Complete step-by-step guide to set up the Automated Project Report Generator locally.

---

## 📋 Prerequisites

Make sure you have installed:
- **Python 3.8 or higher** - [Download here](https://www.python.org/downloads/)
- **Node.js 16 or higher** - [Download here](https://nodejs.org/)
- **Git** (optional) - [Download here](https://git-scm.com/)
- **Google Gemini API Key** - [Get it here](https://ai.google.dev/)

Verify installations:
```bash
python --version
node --version
npm --version
```

---

## 🔑 Step 1: Get Gemini API Key

1. Go to [https://ai.google.dev/](https://ai.google.dev/)
2. Click on "Get API Key" button
3. Select "Create API key in new project" or use existing project
4. Copy your API key (keep it secret!)
5. You'll need this in Step 3

---

## 🖥️ Step 2: Backend Setup

### 2.1 Navigate to Backend Directory
```bash
cd AutomatedProjectReportGenerator/backend
```

### 2.2 Create Virtual Environment (Recommended)

**On Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**On macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

You should see `(venv)` prefix in your terminal.

### 2.3 Install Python Dependencies
```bash
pip install -r requirements.txt
```

This will install:
- FastAPI - Web framework
- Uvicorn - ASGI server
- SQLAlchemy - ORM
- google-generativeai - Gemini API client
- pydantic - Data validation
- python-dotenv - Environment variables

### 2.4 Configure Environment Variables

**Copy the example:**
```bash
copy .env.example .env
```

**Edit .env file:**
Open `.env` in your favorite editor and replace:
```
GOOGLE_API_KEY=your_actual_gemini_api_key_here
```

### 2.5 Seed Test Data
```bash
python seed_data.py
```

This creates sample projects in the database. You should see:
```
✅ Successfully seeded database with 5 sample projects!
1. E-Commerce Platform with AI Recommendations (Web Development & AI) - Status: completed
2. Real-Time Collaborative Code Editor (Web Development) - Status: completed
...
```

### 2.6 Start Backend Server
```bash
python run.py
```

You should see:
```
🚀 Starting Automated Project Report Generator API Server...
📍 Server will be available at: http://localhost:8000
📚 Interactive API docs: http://localhost:8000/docs
```

**Keep this terminal open!**

---

## 🎨 Step 3: Frontend Setup

### 3.1 Open New Terminal Window

Keep the backend running in your first terminal. Open a new terminal/command prompt.

### 3.2 Navigate to Frontend Directory
```bash
cd AutomatedProjectReportGenerator/frontend
```

### 3.3 Install Node Dependencies
```bash
npm install
```

This installs React, Vite, and other dependencies.

### 3.4 Start Development Server
```bash
npm run dev
```

You should see:
```
  VITE v5.0.0  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

---

## ✅ Step 4: Verify Everything Works

### Check Backend
1. Open browser and go to: http://localhost:8000/docs
2. You should see the interactive API documentation
3. Try the GET `/health` endpoint - should return `{"status": "healthy"}`

### Check Frontend
1. Open browser and go to: http://localhost:5173/
2. You should see the beautiful home page
3. Check that the backend status indicator shows "Online" (green dot)

### Test Full Workflow
1. Go to **Projects** page - should see 5 sample projects
2. Go to **Reports** page
3. Click **"⚡ Generate Report"** button
4. Select a project (try the first one)
5. Choose report tone and language
6. Click **"Generate Report"**
7. Wait for report generation (usually 10-30 seconds)
8. View the generated report with multiple sections

---

## 📁 Project Structure After Setup

```
AutomatedProjectReportGenerator/
├── backend/
│   ├── venv/                          # Virtual environment (after setup)
│   ├── app/
│   │   ├── models/__init__.py         # Database models
│   │   ├── routes/                    # API routes
│   │   ├── schemas/__init__.py        # Request/response schemas
│   │   └── services/__init__.py       # Gemini integration
│   ├── config/
│   │   ├── database.py
│   │   └── settings.py
│   ├── project_reports.db             # SQLite database (after seed)
│   ├── uploads/                       # User uploads folder
│   ├── main.py                        # FastAPI app
│   ├── run.py                         # Run server script
│   ├── seed_data.py                   # Database seeding
│   ├── requirements.txt        
│   ├── .env                           # Your API keys (created)
│   └── .env.example
│
└── frontend/
    ├── node_modules/                  # Dependencies (after npm install)
    ├── src/
    │   ├── components/                # React components
    │   ├── pages/                     # React pages
    │   ├── services/                  # API client
    │   ├── main.jsx
    │   ├── App.jsx
    │   └── index.css
    ├── public/
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── index.html
```

---

## 🐛 Troubleshooting

### Backend Won't Start

**Error: "ModuleNotFoundError"**
```bash
# Make sure virtual environment is activated
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Reinstall dependencies
pip install -r requirements.txt
```

**Error: "GOOGLE_API_KEY is not set"**
```bash
# Check your .env file
# Make sure GOOGLE_API_KEY=your_actual_key is there
# Not GOOGLE_API_KEY=your_gemini_api_key_here
```

**Error: "Address already in use"**
```bash
# Port 8000 is already in use
# Either close the other process or change port in .env:
SERVER_PORT=8001  # Use different port
```

### Frontend Won't Start

**Error: "npm: command not found"**
```bash
# Node.js not installed or not in PATH
# Download and install from https://nodejs.org/
node --version  # Verify
```

**Error: "Module not found"**
```bash
# Dependencies not installed
npm install

# Clear cache and retry
rm -rf node_modules package-lock.json
npm install
```

**Error: "Can't connect to backend"**
```
The backend online indicator shows "Offline"
- Make sure backend is running (python run.py)
- Check if it's on port 8000
- Check browser console (F12) for errors
```

### API Doesn't Generate Reports

**Error: "Failed to generate report"**
- Make sure your GOOGLE_API_KEY is valid
- Check API rate limits
- Try a different tone/language
- Check browser console for detailed error

**Database Issues:**
```bash
# Reset database and reseed
rm backend/project_reports.db
cd backend
python seed_data.py
```

---

## 🚀 Production Deployment

When ready to deploy:

### Backend
1. Set `DEBUG=False` in .env
2. Use PostgreSQL instead of SQLite
3. Set proper `CORS_ORIGINS`
4. Use strong `GOOGLE_API_KEY`
5. Deploy to services like: Heroku, Railway, Render, etc.

### Frontend
1. Build for production:
   ```bash
   npm run build
   ```
2. This creates `dist/` folder with optimized files
3. Deploy to: Vercel, Netlify, GitHub Pages, etc.

---

## 📚 Next Steps

1. **Explore the Code** - Read through backend/main.py and frontend/src/App.jsx
2. **Understand the API** - Visit http://localhost:8000/docs
3. **Customize** - Add your own projects and test report generation
4. **Extend** - Add new features or improve UI
5. **Deploy** - Share your project with others!

---

## 🆘 Need Help?

1. Check the main [README.md](./README.md)
2. Review [API_REFERENCE.md](./API_REFERENCE.md)
3. Check browser console (F12) for errors
4. Check server terminal for logs
5. Review Gemini API documentation: https://ai.google.dev/

---

## ✨ Congratulations!

You now have a fully functional AI-powered project report generator! 🎉

Enjoy generating professional reports with Gemini LLM!
