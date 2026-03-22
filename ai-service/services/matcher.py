from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

class SemanticMatcher:
    def __init__(self, model_name="all-MiniLM-L6-v2"):
        # We use a lightweight SBERT model for fast semantic embeddings
        self.model = SentenceTransformer(model_name)

    def match(self, profile_text: str, jobs: list) -> list:
        if not jobs:
            return []

        # Extract job texts
        job_texts = []
        for job in jobs:
            # Support both 'text' field (from example) and title+description
            text = job.get("text", f"{job.get('title', '')} {job.get('description', '')}").strip()
            job_texts.append(text)

        # 1. Generate normalized embeddings
        profile_embedding = self.model.encode([profile_text], normalize_embeddings=True)
        job_embeddings = self.model.encode(job_texts, normalize_embeddings=True)

        # 2. Compute Cosine Similarity
        scores = cosine_similarity(profile_embedding, job_embeddings)[0]

        # Debug Logging (Temporary)
        print("PROFILE:", profile_text)
        print("JOBS:", job_texts)
        print("PROFILE EMB SHAPE:", profile_embedding.shape)
        print("JOB EMB SHAPE:", job_embeddings.shape)
        print("SCORES:", scores)

        # 3. Assign Job IDs and create results array
        results = []
        for i, score in enumerate(scores):
            results.append({
                "job_id": i,
                "score": float(score)
            })
        
        # 4. Sort results descending by score
        results = sorted(results, key=lambda x: x["score"], reverse=True)
        
        return results
