import { Movie } from "@/types/types";

const Facts = ({ movie, mediaType }: { movie: Movie, mediaType: string }) => {
  const runtime = {
    hours: Math.floor(movie ? movie.runtime / 60 : 0),
    minutes: movie ? movie.runtime % 60 : 0,
  };

  return (
    <div className="facts flex mt-2 gap-3 items-center justify-center md:justify-start">
      <span
        className="flex items-center justify-center  w-6.25 h-6.25 text-[15px] rounded "
        style={{
          border: "1px solid rgba(255, 255, 255, 0.6)",
          color: "rgba(255, 255, 255, 0.6)",
        }}
      >
        12
      </span>

      <span className="text-sm">
        {movie.release_date || movie.first_air_date}(FR)
      </span>
      <div className=" gap-2 items-center hidden sm:flex">
        <span className="w-2 h-2 rounded-full bg-white"></span>
        <span className="">
          {movie?.genres[0]?.name} and{" "}
          {movie?.genres[1] ? movie?.genres[1]?.name : ""}{" "}
        </span>
      </div>

      
        {
          mediaType === "movie"? <div className="flex gap-2 items-center">
          <span className="w-2 h-2 rounded-full bg-white"></span>
          <span>
            {runtime?.hours}h {runtime?.minutes}m
          </span>
        </div>: null 
        }
      
    </div>
  );
};

export default Facts;
