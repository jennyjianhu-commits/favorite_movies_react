import { createContext, useContext, useEffect, useState } from "react";

// Create Movie Context,for managing favorite movies
const MovieContext = createContext();
// Custom hook to use Movie Context, simplifies context consumption, improves readability
export const useMovieContext = () => useContext(MovieContext);
// Movie Provider component, wraps around parts of app needing access to movie context
// children: nested components that will have access to the context
export const MovieProvider = ({children}) => {
    const [favorites, setFavorites] = useState([])
  
    // Load favorites from localStorage on initial render, save to localStorage on updates
    // localStorage used for persistence across sessions
    useEffect(() => {
        const storedFavs = localStorage.getItem("favorites");
        if(storedFavs) setFavorites(JSON.parse(storedFavs))
    }, [])

    // Save favorites to localStorage whenever favorites state changes, ensures persistence
    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites)
    ),[favorites]})

    const addToFavorites = (movie) => {
        setFavorites(prev => [...prev, movie])
    }

    const removeFromFavorites = (movieId) => {
        setFavorites(prev => prev.filter(movie => movie.id !== movieId))
    }

    const isFavorite = (movieId) => {
        return favorites.some(movie => movie.id === movieId)
    }
 
    // Context value, provides state and functions to consumers
    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite
    }
 
    // Provide context value to children components, enabling access to movie context
    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}
