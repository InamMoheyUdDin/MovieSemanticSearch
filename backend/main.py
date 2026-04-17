from fastapi import FastAPI
from pydantic import BaseModel, Field
from services.embeddings import get_embeddings
from services.tmdb_fetch import get_many_movies
from services.vector_db import index
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class UserQuery(BaseModel):
    query: str = Field(...)


@app.post("/query")
def handleUserQuery(request: UserQuery):
    query_vector = get_embeddings(request.query)

    results = index.query(
        vector = query_vector,
        top_k = 3,
        include_metadata = True
    )

    recommendations = []

    for match in results["matches"]:
        recommendations.append({
            "id": match["id"], 
            "title": match["metadata"]["title"],
            "overview": match["metadata"]["overview"],
            "genres": match["metadata"].get("genres", []),
            "poster_path": match["metadata"].get("poster_path")
        })

    return {
        "query": request.query,
        "results": recommendations
    }