import MovieCard from '../components/MovieCard';
import { useMovieContext } from '../contexts/MovieContext';
import '../css/Favorites.css'

// Favorites Page
function Favorites(){
    // Get favorites from context
    const {favorites} = useMovieContext();
    // Render favorites or empty state, based on whether there are favorites
    if(favorites){
        return(
            <div className='favorites'>
                <h2>Your Favorites</h2>
                <div>
                    {favorites.map((movie) => (
                        <MovieCard movie={movie} key={movie.id}/>
                    ))}
                </div>
            </div>
        ); 
    }else{
        return (
            <div className="favorites-empty">
            <h2>No Favorite Movies Yet</h2>
            <p>Start adding movies to your favorites and they will appear here!</p>
            </div>
        );
    }
}

export default Favorites;