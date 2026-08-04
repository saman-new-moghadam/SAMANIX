"use client";

import { useState } from "react";
import { CastMember, Movie } from "@/types/types";
import MySwiper from "@/components/media-secion/MySwiper";
import "@/components/media-secion/media-section.css"

const MediaSectionComponent = ({ title, data, needButton=true }: { data: Movie[] | CastMember[], title?: string, needButton?: boolean }) => {
  const [isToday, setIsToday] = useState(true);

  const activeTextClass =
    "bg-linear-to-r from-[#C0FECF] to-[#1ED5A9] bg-clip-text text-transparent";

  return (
    <div>
      <div className="flex items-center gap-8 ">
        <h1 className="text-2xl font-bold">{title}</h1>




{
  needButton? <div className="filtering-button-in-media-section relative flex rounded-full border p-1">
          <div
            className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-black transition-transform duration-300 ease-in-out ${
              isToday ? "translate-x-0" : "translate-x-full"
            }`}
          />


          <button
            onClick={() => setIsToday(true)}
            className="relative z-10 w-24 cursor-pointer rounded-full py-1 text-center"
          >
            <span className={isToday ? activeTextClass : ""}>Today</span>
          </button>

          <button
            onClick={() => setIsToday(false)}
            className="relative z-10 w-24 cursor-pointer rounded-full py-1 text-center"
          >
            <span className={!isToday ? activeTextClass : ""}>This Week</span>
          </button>
        </div> : null
}

        
      </div>

      <MySwiper data={data} />
    </div>
  );
};

export default MediaSectionComponent;
