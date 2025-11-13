# React Movies

A modern, responsive web application for discovering and managing your favorite movies. Browse popular films, search by title, and build your personal collection of favorites—all persisted locally in your browser.

## Features

- **Browse Popular Movies** - Explore trending and popular movies from TMDB
- **Search Functionality** - Find movies by title with real-time search
- **Favorites Management** - Add and remove movies from your personal favorites list
- **Persistent Storage** - Your favorites are saved locally and persist across sessions
- **Responsive Design** - Optimized for desktop and mobile viewing
- **Fast Development** - Vite with Hot Module Replacement (HMR) for instant feedback

## Tech Stack

- **React 19** - Modern UI library with Hooks
- **React Router DOM** - Client-side routing for seamless navigation
- **Vite 7** - Lightning-fast build tool and dev server
- **TMDB API** - Comprehensive movie database
- **ESLint** - Code quality and style consistency
- **localStorage** - Browser-based data persistence

## Getting Started

### Prerequisites

- Node.js 16+ and npm (or yarn)
- A free TMDB API key from [The Movie Database](https://www.themoviedb.org/settings/api)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd frontend
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Configure your TMDB API key:
   - Open `src/services/api.js`
   - Replace the empty `API_KEY` value with your TMDB API key:
     ```javascript
     const API_KEY = 'your_api_key_here';
     ```

### Development

Start the development server:
```bash
bun run dev
```

The app will be available at `http://localhost:5173` with hot module replacement enabled.

### Building

Create a production build:
```bash
bun run build
```

Preview the production build locally:
```bash
bun run preview
```

### Code Quality

Run ESLint to check code quality:
```bash
bun run lint
```

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── NavBar.jsx      # Navigation bar with routing links
│   └── MovieCard.jsx   # Movie card with favorite toggle button
├── pages/              # Page components
│   ├── Home.jsx        # Main page with search and popular movies
│   └── Favorites.jsx   # User's favorite movies collection
├── contexts/           # React Context for state management
│   └── MovieContext.jsx # Global favorites state
├── services/           # API and utility functions
│   └── api.js          # TMDB API integration
├── css/                # Stylesheets
├── App.jsx             # Main app component with routing
└── main.jsx            # Application entry point
```

## Usage

### Home Page
- View popular and trending movies on initial load
- Use the search bar to find movies by title
- Click the heart icon to add movies to your favorites

### Favorites Page
- View all movies in your favorites collection
- Click the heart icon to remove movies
- Your favorites persist even after closing the browser

## State Management

The app uses React Context API for global state:

- **MovieContext** - Manages the global favorites collection
  - `favorites` - Array of favorite movie objects
  - `toggleFavorite()` - Add or remove movies from favorites
  - Persists to localStorage automatically

Component-level state handles:
- Search query input
- Current movie list
- Loading and error states

## API Integration

Movie data is fetched from TMDB API endpoints:
- Popular movies endpoint
- Movie search by query
- Movie details and metadata

All API calls are centralized in `src/services/api.js` for easy maintenance.

## Future Enhancements

- Movie detail pages with full information
- Genre and category filtering
- Movie ratings and reviews
- Advanced search and sorting options
- User authentication
- Dark mode theme
- Social sharing features

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## Support

For questions or issues:
- Check the [TMDB API documentation](https://developers.themoviedb.org/3)
- Review [React documentation](https://react.dev)
- Open an issue on the repository

## Acknowledgments

- Movie data provided by [The Movie Database (TMDB)](https://www.themoviedb.org/)
- Built with [React](https://react.dev) and [Vite](https://vitejs.dev/)
