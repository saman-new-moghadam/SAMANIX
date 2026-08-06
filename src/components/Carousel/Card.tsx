"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import React, { useContext } from "react";
import { LatestContext } from "@/context/latestTrailerContext";
import { Movie } from "@/types/types";

const Card = ({
  movie, 
  index
}: {
  movie: Movie, 
  index: number
}) => {
  const context = useContext(LatestContext);
  
  return (
    <div


      onPointerOver={() => {
        if (context?.selectedMovie && context?.selectedMovie.id === movie.id) return; 
        
        context?.setSelectedMovie(movie); 
      }}

      onPointerLeave={() => {
        context?.setSelectedMovie(null); 
      }}


      style={{ width: "300px" }}
      className="text-center cursor-pointer shrink-0 trailer-card "
    >
      <div className="trailer-image-container relative">
        <Image
          unoptimized
          style={{ width: "300px", height: "169px" }}
          width={300}
          height={169}
          className=" trailer-card-image select-none"
          src={`https://media.themoviedb.org/t/p/w440_and_h660_face${movie.poster_path}`}
          alt=""
        />

        <Play
          className="trailer-play-icon"
          fill="white"
          color="white"
          size={40}
          style={{
            position: "absolute",
            top: "calc(50% - 20px)",
            left: "calc(50% - 20px)",
          }}
        />
      </div>
      <h1 className="font-bold mt-3">{movie.original_title}</h1>
      <p>#{index + 1} In The World</p>
    </div>
  );
};

export default React.memo(Card);
