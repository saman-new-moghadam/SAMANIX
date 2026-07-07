"use client";

import Image from "next/image";
import { ListPlus } from "lucide-react";
import { Bookmark } from "lucide-react";
import { Heart } from "lucide-react";
import { Star } from "lucide-react";

import "@/components/card/Card.css";
import { SetStateAction, useEffect, useRef } from "react";
const Card = ({
  image,
  title,
  date,
  movieName,
  id,
  openCardId,
  setOpenCardId,
}: {
  image: string;
  title: string;
  date: string;
  movieName: string;
  openCardId: null | number;
  setOpenCardId: (value: SetStateAction<number | null>) => void;
  id: number;
}) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenCardId(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [setOpenCardId]);

  return (
    <div className="shrink-0 select-none snap-center  relative">
      <div ref={menuRef} className=" ">
        <Image
          className="rounded-lg shadow-xl"
          src={image}
          alt="bla bla"
          width={148.4}
          height={222.6}
        />
        <div
          onClick={() => setOpenCardId((prev) => (prev === id ? null : id))}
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
              className="
          flex text-[13px] font-bold  items-center gap-1
          p-2 my-1 border-b border-gray-300 
          cursor-pointer 
          hover:bg-(--vibrantDarkBlue)
          hover:text-white
          hover:opacity-100 w-full 
          "
            >
              <Heart size={17} />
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
      </div>
      <h1
        style={{ fontWeight: "600" }}
        className="mt-2 text-sm max-w-[148.4px] truncate"
      >
        {title || movieName}
      </h1>
      <h1 className="text-sm mt-1">{date}</h1>
    </div>
  );
};

export default Card;
