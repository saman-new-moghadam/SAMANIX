"use client";

import MediaSectionComponent from "@/components/media-secion/mediaSection";
import TrendingSkeleton from "@/components/media-secion/TrendingSkeleton";
import { useFavorites } from "@/hooks/favorites";
import { Movie } from "@/types/types";
import Link from "next/link";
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
      {movies.length > 0 ? (
        <div className="all-trending-component mt-4">
          <div className="container-custom-pages py-10">
            <MediaSectionComponent
              title="Favorites"
              needButton={false}
              data={movies}
            />
          </div>
        </div>
      ) : (
        <div className="my-10 ">
          <div className="container-custom-pages">
            <p className="tex-xl  sm:text-2xl ">You dont have any favorite movies yet.</p>
            <Link className="underline underline-offset-4" href={"/"}>Back To Home</Link>
          </div>
        </div>
      )}
    </>
  );
};

export default FavoritesPage;
