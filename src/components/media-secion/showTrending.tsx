'use client'; 


import { Movie } from "@/types/types";
import Card from "../card/Card";
import { useState } from "react";

const ShowCards = ({data}: {data: Movie[]}) => {
  const [openCardId, setOpenCardId] = useState<number | null>(null);

  return (
    <div className="flex flex-row gap-3">
      {data.map((item) => {
        return (
          <Card
            openCardId={openCardId}
            setOpenCardId={setOpenCardId}
            title={item.title}
            movieName={item.name || ""}
            id={item.id}
            key={item.id}
            date={item.release_date}
            image={`https://media.themoviedb.org/t/p/w440_and_h660_face${item.poster_path}`}
          />
        );
      })}
    </div>
  );
};

export default ShowCards;
