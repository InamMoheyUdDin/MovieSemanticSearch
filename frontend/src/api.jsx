import React from "react";

async function handleAPI(query) {
    const response = await fetch("http://127.0.0.1:8000/query", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            query: query
        })
    })

    if (!response.ok) {
        throw new Error("API request failed");
    }

    const data = await response.json()
    return data.results
}

export default handleAPI