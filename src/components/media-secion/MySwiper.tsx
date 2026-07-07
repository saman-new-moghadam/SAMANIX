"use client";

import { useRef, useState } from "react";
import { Movie } from "@/types/types";
import ShowCards from "@/components/media-secion/showTrending";

const MySwiper = ({ data }: { data: Movie[] }) => {
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const startScrollLeft = useRef(0);

  const container = useRef<HTMLDivElement>(null);
  const [isFading, setIsFading] = useState(true);

  return (
    <div
      ref={container}
      className={`swiper-container  mt-5 overflow-x-auto cursor-grab 
         ${isDragging ? "cursor-grabbing" : "snap-x snap-mandatory"} ${isFading ? "is-fading" : null}`}
      onPointerDown={(e) => {
        setIsDragging(true);
        startX.current = e.clientX;
        startScrollLeft.current = container.current?.scrollLeft || 0;
        e.preventDefault();
      }}
      onPointerMove={(e) => {
        if (isDragging === false) return;
        setIsFading(container.current?.scrollLeft === 0);
        const distance = e.clientX - startX.current;
        container.current!.scrollLeft = startScrollLeft.current - distance;
      }}
      onPointerUp={() => {
        setIsDragging(false);
      }}
      onPointerLeave={() => {
        setIsDragging(false);
      }}
    >
      <ShowCards data={data} />
    </div>
  );
};

export default MySwiper;
