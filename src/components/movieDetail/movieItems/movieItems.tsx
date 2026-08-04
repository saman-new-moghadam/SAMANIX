import {
  Heart,
  Bookmark,
  ListPlus,
  Play
} from "lucide-react";
import Item from "./item";

const MovieItems = () => {
  return <div className="mt-5 flex items-center gap-5 justify-center md:justify-start">
    <Item Icon={ListPlus} />
    <Item Icon={Heart} />
    <Item Icon={Bookmark} />

    <div className="flex gap-2 ml-3 cursor-pointer p-1  hover:text-gray-400  transition-all duration-100 ease-in-out">
      <Play className="translate-y-1" size={17} fill="currentColor"/> 
      <span className="hover:border-b">Play Trailer</span>
    </div>

  </div>;
};

export default MovieItems;
