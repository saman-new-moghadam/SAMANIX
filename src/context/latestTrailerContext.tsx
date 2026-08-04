'use client';
import { Movie } from "@/types/types";
import { createContext, Dispatch, SetStateAction, useState } from "react";


interface LatestContextType {
  selectedMovie: Movie | null, 
  setSelectedMovie: Dispatch<SetStateAction<Movie | null>>
}
 

const LatestContext = createContext<LatestContextType | null>(null); 

const LatestContextProvider = ({children}: {children: React.ReactNode}) => {
  const [selectedMovie, setSelectedMovie] = useState< Movie | null>(null); 

  return ( 
    <LatestContext.Provider value={{selectedMovie, setSelectedMovie}}>{children}</LatestContext.Provider>
   );
}
 
export { LatestContextProvider, LatestContext };