# Intelligent Job Application Automation Engine (IJAAE)

A fully autonomous, 3-tier architecture system that discovers jobs, uses Sentence-Transformers (SBERT) for semantic profile-to-job matching, generates tailored cover letters using LLMs, and autonomously applies to jobs with human-in-the-loop verification using Playwright.

## 🏗 System Architecture

1. **Frontend**: React + Vite + Tailwind CSS + Zustand (State Management)
2. **Backend**: Node.js + Express + Prisma ORM (SQLite local/PostgreSQL prod)
3. **AI Service**: Python + FastAPI + PyMuPDF + SentenceTransformers + FAISS + OpenAI
4. **Automation Engine**: Node.js + Playwright for web scraping and generic form heuristical filling.

---

## 🚀 Setup & Execution Guide

### 1. Start the Data & API Backend
This handles data persistence (Users, Profiles, Applications, Matches).
```bash
cd backend
npm install
# Migrate the database (Using SQLite by default)
npx prisma migrate dev --name init
# Start the Backend Server
npm run dev
```

### 2. Start the AI Core Service
This microservice provides semantic embedding, FAISS indexing, PDF parsing, and Cover Letter generation via GPT.
```bash
cd ai-service
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Ensure you have your OPENAI_API_KEY in the environment
export OPENAI_API_KEY="sk-..."

# Start the FastAPI Server
uvicorn main:app --reload --port 8000
```
*API Docs available at http://localhost:8000/docs*

### 3. Start the Playwright Automation Engine
This service handles web automation for dynamically mapping and filling application forms.
```bash
cd automation
npm install
npx playwright install chromium

# Start the Automation service on Port 4000
npm run dev   # Or npx ts-node index.ts
```

### 4. Start the Frontend Dashboard
Provides a user-friendly UI to track analytics, upload profile details, review matching scores, and trigger the human-in-the-loop executions.
```bash
cd frontend
npm install
npm run dev
```
*Open http://localhost:5173 to view.*

---

## ⚙️ How It Works (Autonomy Pipeline)

1. **Scraping**: The `automation` service hits job boards using Playwright to extract unauthenticated URLs.
2. **Matching Engine (SBERT)**: The `ai-service` receives jobs and compares them with your profile embeddings. Jobs are scored using FAISS Cosine Similarity (Inner Product).
3. **Generation Engine**: For high-matching jobs, OpenAI API generates tailored Cover Letters based strictly on resume facts.
4. **Auto-Applier**: A Playwright instance spins up, navigates to the job form, maps abstract IDs to standard names (`name`, `email`, `cover`), and fills them. It pauses before submitting to allow **Human-in-the-Loop** verification.
