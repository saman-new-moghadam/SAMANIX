"use client";

import { Heart, Bookmark, ListPlus, Play } from "lucide-react";
import Item from "./item";

const MovieItems = ({
  id,
  media_type,
}: {
  id: string;
  media_type: "movie" | "tv" | "person";
}) => {

  
  return (
    <div className="mt-5 flex items-center gap-5 justify-center md:justify-start">
      <Item Icon={Heart} id={id} media_type={media_type} />
      <Item Icon={Bookmark} id={id} media_type={media_type} />

      <div className="flex gap-2 ml-3 cursor-pointer p-1  hover:text-gray-400  transition-all duration-100 ease-in-out">
        <Play className="translate-y-1" size={17} fill="currentColor" />

        <a href="#movie-trailer" className="hover:border-b">
          Play Trailer
        </a>
      </div>
    </div>
  );
};

export default MovieItems;
