import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard"
import "../css/Home.css"
import {getPopularMovies,searchMovies} from "../services/api"

// Home Page Component
function Home(){
    // State variables
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    // Fetch popular movies on component mount, only once
    useEffect(() => {
        const loadPopularMovies = async () => {
            try{
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            }catch(error){
                console.log(error);
                setError("Failed to load movies...");
            }finally{
                setLoading(false);
            }
        };
        loadPopularMovies();
    },[])

    // Handle search form submission
    const handlesearch = async (e) => {
        e.preventDefault();// Prevent default form submission
        if (!searchQuery.trim()) return
        if (loading) return // Prevent multiple searches while loading
        
        setLoading(true)
        try{
            const searchResults = await searchMovies(searchQuery)
            setMovies(searchResults) // Update movies with search results
            setError(null) // Clear any previous errors
        }catch(err){
            console.log(err)
            setError("Failed to search movies...")
        }finally{
            setLoading(false)
        }
    };

    return(
        <div className="home">
            <form onSubmit={handlesearch} className="search-form">
                <input type="text" placeholder="search for movies..." className="search-input"
                value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}/>
                <button type="submit" className="search-button">Search</button>
            </form>

            {error && <div className="error-message">{error}</div>}

            {loading ? (<div className="loading">Loading...</div>) : (
                <div className="movies-grid">
                {movies.map(
                    (movie) => (
                      movie.title.toLowerCase().startsWith(searchQuery)  
                      && <MovieCard key={movie.id} movie={movie}/>
                    )      
                )}
            </div>
            )}
        </div>
    )
}

export default Home;