"use client";

import Card from "@/components/card/Card";
import { useFavoriteContext } from "@/context/FavoriteProvide";
import { useFavorites } from "@/hooks/favorites";
import { Movie } from "@/types/types";
import { useEffect, useState } from "react";

const FavoritesPage = () => {
  const [mounted, setMounted] = useState(false);
  const [movies, setMovies] = useState<Movie[]>([]);

  const [openCardId, setOpenCardId] = useState<number | null>(null);

  const { fetchMyFavorites } = useFavorites();
  const { favorites } = useFavoriteContext();

  useEffect(() => {
    async function loadFavorites() {
      const movies = await fetchMyFavorites();
      setMovies(movies);
      setMounted(true);
    }
    loadFavorites();
  }, [fetchMyFavorites, favorites]);

  if (!mounted) return null;


  return (
    <div>
      <div className="container-custom-pages">
        <div className="flex flex-row gap-3 flex-wrap py-10">
          {movies.map((item) => {
            return (
              <Card
                key={item.id}
                id={item.id}
                date={item.release_date ?? item.first_air_date}
                image={`https://media.themoviedb.org/t/p/w440_and_h660_face${item.poster_path}`}
                media_type={item.media_type}
                movieName={item.name}
                title={item.title}
                setOpenCardId={setOpenCardId}
                openCardId={openCardId}
                wasDragging={false}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FavoritesPage;
