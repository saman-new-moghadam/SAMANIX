"use client";

import MediaSectionComponent from "@/components/media-secion/mediaSection";
import TrendingSkeleton from "@/components/media-secion/TrendingSkeleton";
import { useFavorites } from "@/hooks/favorites";
import { Movie } from "@/types/types";
import { useEffect, useState } from "react";

const FavoritesPage = () => {
  const [mounted, setMounted] = useState(false);
  const [movies, setMovies] = useState<Movie[]>([]);

  const { fetchMyFavorites } = useFavorites();

  useEffect(() => {
    async function loadFavorites() {
      const movies = await fetchMyFavorites();
      setMovies(movies);
      setMounted(true);
    }
    loadFavorites();
  }, [fetchMyFavorites]);

  if (!mounted) return <TrendingSkeleton />;

  return (
    <>
    <div className="all-trending-component mt-4">
      <div className="container-custom-pages py-10">
        <MediaSectionComponent title="Favorites" needButton={false} data={movies} />
      </div>
    </div>
    </>
  );
};

export default FavoritesPage;
