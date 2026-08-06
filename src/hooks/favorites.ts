"use client";

import { getMovieDetail } from "@/app/services/movie";
import { useFavoriteContext } from "@/context/FavoriteProvide";
import { Movie } from "@/types/types";
import { useCallback } from "react";

type mediaType = "movie" | "tv" | "person";

export const useFavorites = () => {
  const { favorites, setFavorites } = useFavoriteContext();

  const addFavorite = (id: string, media_type: mediaType) => {
    const key = `${media_type}-${id}`;

    setFavorites((prev) => {
      const updated = { ...prev, [key]: media_type };
      localStorage.setItem("favorites", JSON.stringify(updated));
      return updated;
    });
  };

  const removeFavorite = (id: string, media_type: mediaType) => {
    setFavorites((prev) => {
      const updated = { ...prev };

      delete updated[`${media_type}-${id}`];

      localStorage.setItem("favorites", JSON.stringify(updated));

      return updated;
    });
  };

  const fetchMyFavorites = useCallback(async () => {
    const movies = await Promise.all(
      Object.keys(favorites).map(async (key) => {
        const [media_type, movie_id] = key.split("-") as [mediaType, string];

        const response = await fetch(
          `/api/tmdb/favorite/${media_type}/${movie_id}`,
        );

        if (!response.ok) {
          return;
        }

        const data = await response.json();
        if (data?.movie) {
          return { ...data.movie, media_type: media_type };
        }
      }),
    );

    return movies.filter(Boolean) as Movie[];
  }, [favorites]);

  return {
    addFavorite,
    removeFavorite,
    fetchMyFavorites,
  };
};
