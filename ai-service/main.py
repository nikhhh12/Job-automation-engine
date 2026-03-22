from fastapi import FastAPI, UploadFile, File, HTTPException
from pydantic import BaseModel
from typing import List
from services.pdf_parser import extract_text_from_pdf
from services.matcher import SemanticMatcher
from services.generator import generate_cover_letter

app = FastAPI(title="IJAAE AI Service", description="AI core engine for extracting, matching, and generating job application assets.")

matcher = SemanticMatcher()

class MatchRequest(BaseModel):
    profile_text: str
    jobs: List[dict] # { "id": "1", "description": "...", "title": "..." }

class GenerateRequest(BaseModel):
    profile_text: str
    job_description: str
    job_title: str

@app.post("/api/ai/parse-pdf")
async def parse_pdf(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")
    
    contents = await file.read()
    text = extract_text_from_pdf(contents)
    return {"text": text}

@app.post("/api/ai/match")
async def match_jobs(req: MatchRequest):
    try:
        results = matcher.match(req.profile_text, req.jobs)
        return {"matches": results}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ai/generate-cover-letter")
async def generate_cl(req: GenerateRequest):
    try:
        cover_letter = generate_cover_letter(req.profile_text, req.job_description, req.job_title)
        return {"cover_letter": cover_letter}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
