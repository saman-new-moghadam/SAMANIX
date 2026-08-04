"use client";

import { useRef, useState } from "react";
import Card from "./Card";
import { Movie } from "@/types/types";

const Swiper = ({ data }: { data: Movie[] }) => {
  const [isDragging, setIsDragging] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const startScrollLeft = useRef(0);

  return (
    <div
      onPointerDown={(e) => {
        setIsDragging(true);
        startX.current = e.clientX;
        startScrollLeft.current = container.current?.scrollLeft || 0;

        e.preventDefault();
      }}
      onPointerMove={(e) => {
        if (!isDragging) return;
        const distance = e.clientX - startX.current;
        container.current!.scrollLeft = startScrollLeft.current - distance;
      }}
      onPointerLeave={() => {
        setIsDragging(false);
      }}
      onPointerUp={() => {
        setIsDragging(false);
      }}
      ref={container}
      className={`w-full snap-x snap-mandatory overflow-x-auto mt-5 trailer-carousel cursor-grab ${isDragging ? "cursor-grabbing" : ""}`}
    >
      <div className="flex flex-row gap-3">
        {data.map((item, index) => {
          return <Card movie={item} key={item.id} index={index} />;
        })}
      </div>
    </div>
  );
};

export default Swiper;
