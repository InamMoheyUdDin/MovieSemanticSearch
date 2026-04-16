import React, { useState } from "react";


function SearchBar(props) {

    const [input, setInput] = useState("")

    function handleSearch(e) {
        e.preventDefault()
        props.onSearch(input)
        setInput("")
    }
    return (
        <form onSubmit={handleSearch}>
            <div>
                <input
                    type="text"
                    placeholder="Search For Movie"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button type="submit">Search</button>
            </div>
        </form>
    )
}

export default SearchBar