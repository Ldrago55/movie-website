const Search = ({searchTerm, setSearchTerm}) => {
    return (
        <div className="search flex justify-center items-center">
            <div className="input">
                <img src="search.svg" alt="search icon" />
                <input 
                    type="text" 
                    placeholder="Search for a movie.."
                    onChange={(e) => {setSearchTerm(e.target.value)}}
                />
            </div>
        </div>
    );
}

export default Search;