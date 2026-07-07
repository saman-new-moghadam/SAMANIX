import { Movie } from "@/types/types";
import { tmdbFetch } from "../lib/tmdb";

export type TrendingAPI = {
  page: number;
  results: Movie[];
};

export async function getTrendMovies() {
    return await tmdbFetch<TrendingAPI>("/trending/all/week")
} 

export async function getPopularMovie() {
  return await tmdbFetch<TrendingAPI>('/movie/popular');
}

export async function getTopRatedMovie() {
  return await tmdbFetch<TrendingAPI>('/movie/top_rated?language=en-US&page=1')
}