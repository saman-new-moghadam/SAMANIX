import { Movie, Person } from "@/types/types";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const MovieSearchCard = ({ movie }: { movie: Movie | Person }) => {

  if (movie.media_type === "person") {
    return (
      <div className="flex flex-col sm:flex-row border border-gray-300 rounded-xl p-5 ">
        <div className="relative min-w-23.5 min-h-45.5 sm:min-w-23.5 sm:min-h-34.75  ">
          {movie.profile_path ? (
            <Image
              className="rounded-tl-xl rounded-bl-xl"
              unoptimized
              alt={movie.name}
              src={`https://image.tmdb.org/t/p/w500${movie.profile_path}`}
              fill
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-gray-300"></div>
          )}
        </div>
        <div className="flex text-black">
          <h3 className="text-md font-semibold hover:underline underline-offset-2 hover:text-(--lightBlue)">
            {movie.name}
          </h3>
        </div>
      </div>
    );
  }

  if (movie.media_type === "movie" || movie.media_type === "tv") {
    const date = new Date(movie.first_air_date ?? movie.release_date);
    return (
      <div className="flex flex-col sm:flex-row border border-gray-300 rounded-xl">
        <div className="relative min-w-23.5 min-h-45.5 sm:min-w-23.5 sm:min-h-34.75 ">
          <Image
            className="rounded-tl-xl rounded-bl-xl"
            unoptimized
            alt={movie.name ?? movie.title}
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            fill
          />
        </div>
        <div className="flex flex-col text-black p-3 gap-3">
          <div>
            <Link href={`/${movie.media_type}/${movie.id}`}>
              <h3 className="text-md font-semibold hover:underline underline-offset-2 hover:text-(--lightBlue)">
                {movie.title ?? movie.name}
              </h3>
            </Link>
            <p className="text-sm opacity-70">{date.toDateString()}</p>
          </div>
          <p className="text-[15px] pr-5 pb-5">{movie.overview}</p>
        </div>
      </div>
    );
  }
};

export default React.memo(MovieSearchCard);
