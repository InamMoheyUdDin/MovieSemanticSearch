import requests
import os
from dotenv import load_dotenv

load_dotenv()

base_url = "https://api.themoviedb.org/3"

def get_many_movies(pages=5):
    all_movies = []

    genres_map = get_genres()

    for page in range(1, pages + 1):
        url = f"{base_url}/movie/popular"
        params = {
            "api_key": os.getenv("TMDB_API_KEY"),
            "page": page
        }

        response = requests.get(url, params=params).json()

        for m in response["results"]:
            if not m["overview"]:
                continue

            all_movies.append({
                "id": str(m["id"]),
                "title": m["title"],
                "overview": m["overview"],
                "genres": [genres_map[g] for g in m["genre_ids"]],
                "poster_path": m["poster_path"]
            })

    return all_movies

def get_genres():
    url = f"{base_url}/genre/movie/list"
    params = {"api_key": os.getenv("TMDB_API_KEY")}

    res = requests.get(url, params=params).json()
    return {g["id"]: g["name"] for g in res["genres"]}