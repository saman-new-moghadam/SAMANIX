import Image from "next/image";
import Facts from "./facts";
import UserScore from "../score/circleScore";
import Emoji from "./emoji";
import WhatIsYourVibe from "./whatIsYourVibe";
import MovieItems from "./movieItems/movieItems";
import DirectorAndAuthor from "./directorAndAuthor";
import { Movie } from "@/types/types";

const MovieDetailAndCard = ({ movie, media_type, id }: { movie: Movie,  media_type: "movie" | "tv" | "person", id: string; }) => {
  function getYear(date: string) {
    const myDate = date.split("-");
    return myDate[0];
  }
  return (
    <>
      <div
        style={{
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundImage: `url(https://image.tmdb.org/t/p/original/${movie.poster_path})`,
          backgroundColor: "black",
        }}
        className="relative min-h-[532px] py-2 text-white "
      >
        <div className="absolute inset-0 text-white bg-black opacity-81 "></div>

        <div className="container-custom-pages relative z-10">
          <div className="flex flex-col md:flex-row gap-8">
            {/* the container */}
            <div className="mt-9 shrink-0 m-auto">
              <div className="relative movie-detail-image-container h-full">
                <Image
                  unoptimized
                  src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                  alt="Movie Image"
                  width={300}
                  height={450}
                  className="h-full max-h-[500px] rounded-lg shrink-0 movie-detail-image"
                />
                <span className="expand-in-movie-detail cursor-pointer font-bold absolute invisible text-2xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  Expand
                </span>
              </div>
            </div>

            <div className="mt-13 text-center md:text-left">
              <h1 className="text-3xl font-bold">
                {movie?.title || movie?.name || ""}
                <span className="font-normal opacity-80">
                  ({getYear(movie?.release_date || movie?.first_air_date || "")})
                </span>
              </h1>

              <Facts movie={movie} mediaType={media_type} />

              <div className="mt-5 flex items-center gap-4 justify-center md:justify-start">
                <UserScore score={movie.vote_average} />
                <Emoji />
                <WhatIsYourVibe />
              </div>
              <MovieItems id={id} media_type={media_type} />

              <div className="movie-detail-and-overview mt-8">
                <h1 className="text-xl italic font-medium text-gray-400">
                  {movie.tagline}
                </h1>
                <h2 id="movie-detail-overview" className="text-xl font-bold mt-3">Overview</h2>
                <p className="text-sm leading-relaxed mt-1">{movie.overview}</p>
                <DirectorAndAuthor mediaType={media_type} id={id} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MovieDetailAndCard;
