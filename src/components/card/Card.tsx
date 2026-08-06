"use client";

import Image from "next/image";

import "@/components/card/Card.css";
import React, { SetStateAction, useEffect, useRef } from "react";
import Ellipses from "./Ellipsis";
import Link from "next/link";
const Card = ({
  image,
  title,
  date,
  movieName,
  id,
  openCardId,
  setOpenCardId,
  wasDragging,
  media_type,
}: {
  image: string;
  title: string;
  date: string;
  movieName: string;
  openCardId: null | number;
  setOpenCardId: (value: SetStateAction<number | null>) => void;
  id: number;
  wasDragging: boolean;
  media_type: "movie" | "tv" | "person";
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
      <Link
        prefetch={false}
        href={`${media_type}/${id}`}
        onClick={(e) => {
          if (wasDragging) {
            e.preventDefault();
          }
        }}
      >
        <div ref={menuRef}>
          <Image
            unoptimized
            className="rounded-lg shadow-xl"
            src={image}
            alt="bla bla"
            width={148.4}
            height={222.6}
          />
          <Ellipses
            id={id}
            media_type={media_type}
            setOpenCardId={setOpenCardId}
            openCardId={openCardId}
          />
        </div>
        <h1
          style={{ fontWeight: "600" }}
          className="mt-2 text-sm max-w-[148.4px] truncate"
        >
          {title || movieName}
        </h1>
        <h1 className="text-sm mt-1">{date}</h1>
      </Link>
    </div>
  );
};

export default React.memo(Card);
