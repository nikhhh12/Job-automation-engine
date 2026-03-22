import openai
import os

# Note: Ensure OPENAI_API_KEY is set in environment or .env
openai.api_key = os.getenv("OPENAI_API_KEY", "")

def generate_cover_letter(profile_text: str, job_description: str, job_title: str) -> str:
    """
    Generates a tailored cover letter based on standard profile text and job description.
    """
    if not openai.api_key:
        return "[Mocked Cover Letter] - OPENAI_API_KEY is missing.\n\nDear Hiring Manager,\n\nI am very interested in the role.\n\nSincerely,\nCandidate"

    prompt = f"""
    You are an expert career coach and professional writer.
    Generate a tailored, ATS-friendly cover letter for the following job using the candidate's profile.
    Keep it factual, do not invent experience not present in the profile.

    JOB TITLE: {job_title}
    
    JOB DESCRIPTION:
    {job_description}

    CANDIDATE PROFILE:
    {profile_text}
    """

    try:
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a professional cover letter generator. Output only the cover letter text, no conversational filler."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
            max_tokens=600
        )
        return response.choices[0].message.content.strip()
    except Exception as e:
        print(f"OpenAI error: {e}")
        return f"[Error generating cover letter: {str(e)}]"
