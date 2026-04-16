from MovieRecommendation.AISemanticSearch.backend.services.embeddings import get_embeddings
from vector_db import index
from tmdb_fetch import get_many_movies

movies = get_many_movies(pages=5)

vectors = []

for movie in movies:
    if not movie["overview"]:
        continue
    embeds = get_embeddings(movie["overview"])

    vectors.append(
        {
            "id": movie["id"],
            "values": embeds,
            "metadata": {
                "title": movie["title"],
                "overview": movie["overview"],
                "genres": movie["genres"]
            }
        }
    )

    if len(vectors) >=50:
        index.upsert(vectors)
        vectors = []

if vectors:
    index.upsert(vectors)

