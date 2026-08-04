'use client'; 

import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useState,
} from "react";


type FavoriteContextType = {
  favorites: Record<string, mediaType>;
  setFavorites: Dispatch<SetStateAction<Record<string, mediaType>>>;
};

const FavoriteContext = createContext<FavoriteContextType | null>(null);

type mediaType = "movie" | "tv" | "person";

const FavoriteProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<Record<string, mediaType>>(() => {
    if (typeof window === "undefined") return {};

    const stored = localStorage.getItem("favorites");

    if (!stored) {
      localStorage.setItem("favorites", "{}");
      return {};
    }

    return JSON.parse(stored);
  });

  return (
    <FavoriteContext.Provider value={{ favorites, setFavorites }}>
      {children}
    </FavoriteContext.Provider>
  );
};

export const useFavoriteContext = () => {
  const context = useContext(FavoriteContext);

  if (!context) {
    throw new Error(
      "useFavoriteContext must be used within FavoriteProvider"
    );
  }

  return context;
};

export default FavoriteProvider;
