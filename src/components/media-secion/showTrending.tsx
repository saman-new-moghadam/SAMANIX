"use client";

import { CastMember, Movie } from "@/types/types";
import Card from "../card/Card";
import { useState } from "react";
import CastCard from "../movieDetail/cast/castCard";

const ShowCards = ({
  data,
  wasDragging,
}: {
  data: Movie[] | CastMember[];
  wasDragging: boolean;
}) => {
  const [openCardId, setOpenCardId] = useState<number | null>(null);

  return (
    <div className="flex flex-row gap-3">
      {data.map((item) => {
        if('poster_path' in item) {
          return (
          <Card
            wasDragging={wasDragging}
            openCardId={openCardId}
            setOpenCardId={setOpenCardId}
            title={item.title}
            movieName={item.name || ""}
            id={item.id}
            key={item.id}
            date={item.release_date}
            media_type={item.media_type}
            image={`https://media.themoviedb.org/t/p/w440_and_h660_face${item.poster_path}`}
          />
        );
        }
        return <CastCard key={item.id} actor={item}/>
      })}
    </div>
  );
};

export default ShowCards;
