import { Credits, Movie, Review } from "@/types/types";
import { tmdbFetch } from "../lib/tmdb";

export type TrendingAPI = {
  page: number;
  results: Movie[];
};

export async function getTrendMovies() {
  try {
    return await tmdbFetch<TrendingAPI>("/trending/all/week");
  } catch (error) {
    console.log("error: ", error);
    return null;
  }
}

export async function getPopularMovie() {
  return await tmdbFetch<TrendingAPI>("/movie/popular");
}

export async function getTopRatedMovie() {
  return await tmdbFetch<TrendingAPI>("/movie/top_rated?language=en-US&page=1");
}









export async function getMovieDetail(
  id: string,
  mediaType: "movie" | "tv" | "person",
) {
  const movie= await tmdbFetch<Movie>(`/${mediaType}/${id}`);

  if (!movie) return null;

  const [credits, reviews, social, keywords] = await Promise.all([
    tmdbFetch<Credits>(`/${mediaType}/${id}/credits`),
    tmdbFetch<{ results: Review[] }>(`/${mediaType}/${id}/reviews`),
    tmdbFetch<{
      instagram_id: string;
      facebook_id: string;
      twitter_id: string;
    }>(`/${mediaType}/${id}/external_ids`),

    tmdbFetch<{
      keywords?: { id: number; name: string }[];
      results?: { id: number; name: string }[];
    }>(`/${mediaType}/${id}/keywords`),
  ]);

  return {movie, credits, reviews, social, keywords}
}
