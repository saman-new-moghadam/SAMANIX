import { useFavoriteContext } from "@/context/FavoriteProvide";
import { useFavorites } from "@/hooks/favorites";
import { LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";

const Item = ({
  Icon,
  id,
  media_type,
}: {
  Icon: LucideIcon;
  id?: string;
  media_type?: "movie" | "tv" | "person";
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
    if (id && media_type) {
      if (favoriteOrNot) {
        favorite.removeFavorite(String(id), media_type);
      } else {
        favorite.addFavorite(String(id), media_type);
      }
    }
  };

  return (
    <div
      onClick={() => handleFavorite()}
      className="w-[46px] h-[46px] rounded-full flex items-center justify-center cursor-pointer"
      style={{
        backgroundColor: "var(--vibrantDarkBlue)",
      }}
    >
      {" "}
      <Icon
        fill={favoriteOrNot ? "red" : undefined}
        className={`${favoriteOrNot ? "text-red-600" : undefined}`}
        size={17}
      />
    </div>
  );
};

export default Item;
