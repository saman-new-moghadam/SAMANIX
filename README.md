# SAMANIX 🎬 SAMANIX is a modern movie and TV show discovery platform built with Next.js and TMDB API. This project allows users to explore movies and TV shows, search for content, view detailed information, watch trailers, manage favorites, and enjoy a responsive experience across different devices. This project was created as a Portfolio Project to demonstrate modern Next.js development, TypeScript, API integration, and clean frontend architecture. ## Features * Browse trending movies and TV shows * Search movies, TV shows, and people * View movie details * View TV show details * Watch trailers * View cast information * Read reviews * Add and remove favorites using LocalStorage * Responsive design * Loading states * Error handling * Custom Not Found page * Authentication UI with Clerk ## Tech Stack * Next.js 16.2.9 * React * TypeScript 5 * Tailwind CSS 4 * TMDB API * Clerk Authentication * LocalStorage ## Architecture * Next.js App Router * Server Components * Client Components * Route Handlers * Custom React Hooks * Context API * TypeScript for type safety * Environment variables for API keys TMDB API requests are handled through server-side routes to keep API keys secure. ## Pages Home:
/
Movie:
/movie/[id]
/movie/[id]/reviews
TV:
/tv/[id]
/tv/[id]/reviews
Favorites:
/favorites
Search:
/search/movie?q=query
Authentication:
/sign-in
/sign-up
## TMDB API Integration Used APIs: * Trending movies and shows * Popular movies * Top rated movies * Movie details * TV details * Search * Videos and trailers * Credits * Reviews Main endpoints:
/trending/all/week
/trending/all/day

/movie/popular
/movie/top_rated
/movie/{id}

/tv/{id}

/search/multi

/movie/{id}/videos
/tv/{id}/videos

/movie/{id}/credits
/tv/{id}/credits

/movie/{id}/reviews
/tv/{id}/reviews
## Screenshots ![Screenshot 1](https://cdn.phototourl.com/free/2026-08-06-7264e55a-a459-48b0-8718-890e6d78b1fa.png) ![Screenshot 2](https://cdn.phototourl.com/free/2026-08-06-4a4bd6cd-73b1-4440-bbf5-de32b92af9bd.png) ![Screenshot 3](https://cdn.phototourl.com/free/2026-08-06-7439b357-8493-4cc0-915b-f368b2f818c6.png) ![Screenshot 4](https://cdn.phototourl.com/free/2026-08-06-547b5e33-b7f5-4158-b1b6-f082fca261d9.png) ## Installation Clone the repository:
git clone https://github.com/saman-new-moghadam/SAMANIX.git
Install dependencies:
npm install
Create a .env.local file:
TMDB_API_KEY=your_tmdb_api_key

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

CLERK_SECRET_KEY=your_clerk_secret_key
Run the project:
npm run dev
Open:
http://localhost:3000

## Demo
https://samanix.vercel.app/

## Future Improvements * Cloud-based favorites * Advanced filtering * Better recommendations * More user features ## Repository GitHub: https://github.com/saman-new-moghadam/SAMANIX.git ## License This project is created for educational and portfolio purposes.