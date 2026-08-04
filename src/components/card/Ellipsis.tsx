'use client'; 

import { useFavoriteContext } from "@/context/FavoriteProvide";
import { useFavorites } from "@/hooks/favorites";
import { ListPlus } from "lucide-react";
import { Bookmark } from "lucide-react";
import { Heart } from "lucide-react";
import { Star } from "lucide-react";
import { SetStateAction, useEffect, useState } from "react";

const Ellipses = ({
  id,
  media_type,
  openCardId,
  setOpenCardId,
}: {
  openCardId: null | number;
  setOpenCardId: (value: SetStateAction<number | null>) => void;
  id: number;
  media_type: "movie" | "tv" | "person";
}) => {
  const favorite = useFavorites();

  const FavoriteContext = useFavoriteContext();

  const [favoriteOrNot, setFavoriteOrNot] = useState<string | undefined>(
    undefined,
  );

  useEffect(() => {
    function bro() {
      setFavoriteOrNot(FavoriteContext.favorites[`${media_type}-${id}`]);
    }
    bro();
  }, [FavoriteContext.favorites, id, media_type]);

  const handleFavorite = () => {
    console.log("favoriteOrNot: ", favoriteOrNot);
    if (favoriteOrNot) {
      console.log("When Removoed");
      favorite.removeFavorite(String(id), media_type);
    } else {
      console.log("When add");
      favorite.addFavorite(String(id), media_type);
    }
  };

  return (
    <>
      <div
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpenCardId((prev) => (prev === id ? null : id));
        }}
        className="
          absolute rounded-full 
          bg-gray-100 opacity-75  
          top-3 right-3 cursor-pointer 
          flex items-center justify-center 
          w-5 h-5 hover:bg-blue-400
          card-option
          "
      >
        <span className="font-bold">⋯</span>
      </div>
      {/* options */}
      {openCardId === id && (
        <div
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          className={`
            card-options-items
            w-[126px] h-[166px] bg-white absolute 
            z-40 top-10 -right-6 
            rounded-md p-1 
             `}
        >
          <div
            className="
          flex text-[13px] font-bold  items-center gap-1
          p-2 my-1 border-b border-gray-300 
          cursor-pointer 
          hover:bg-(--vibrantDarkBlue)
          hover:text-white
          hover:opacity-100 w-full 
          "
          >
            <ListPlus size={17} />
            <span className="">Add to List</span>
          </div>

          <div
            onClick={handleFavorite}
            className="
              flex text-[13px] font-bold  items-center gap-1
              p-2 my-1 border-b border-gray-300 
              cursor-pointer 
              hover:bg-(--vibrantDarkBlue)
              hover:text-white
              hover:opacity-100 w-full 
              "
          >
            <Heart
              fill={favoriteOrNot ? "red" : undefined}
              className={`${favoriteOrNot ? "text-red-600" : undefined}`}
              size={17}
            />
            <span className="">Favorite</span>
          </div>

          <div
            className="
              flex text-[13px] font-bold  items-center gap-1
              p-2 my-1 border-b border-gray-300 
              cursor-pointer 
              hover:bg-(--vibrantDarkBlue)
          hover:text-white
          hover:opacity-100 w-full 
          "
          >
            <Bookmark size={17} />
            <span className="">Watchlist</span>
          </div>

          <div
            className="
              flex text-[13px] font-bold  items-center gap-1
              p-2 my-1 border-b border-gray-300 
              cursor-pointer 
              hover:bg-(--vibrantDarkBlue)
              hover:text-white
              hover:opacity-100 w-full 
              "
          >
            <Star size={17} />
            <span className="">Your rating</span>
          </div>
        </div>
      )}
      {/* end of Options */}
    </>
  );
};

export default Ellipses;
