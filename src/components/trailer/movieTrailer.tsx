import { tmdbFetch } from "@/app/lib/tmdb";

import { VideosResponse } from "@/types/types";
const TrailerComponent = async ({
  id,
  media_type,
}: {
  id: number;
  media_type: "movie" | "tv" | "person";
}) => {
  const data: VideosResponse | null = await tmdbFetch(
    `/${media_type}/${id}/videos`,
  );
  if (data === null) {
    return <h1> there is no Video </h1>;
  }
  const trailers = data.results.filter(
    (item) =>
      ["YouTube"].includes(item.site) &&
      ["Trailer", "Teaser", "Clip", "Featurette"].includes(item.type),
  );

  if (trailers.length === 0) {
    return null;
  }

  return (
    <div id="movie-trailer" className="mt-10 mb-10">
      <div className="container-custom-pages ">
          <div className="w-full">
            <iframe
              className="w-full h-[400px] rounded-2xl"
              src={`https://www.youtube.com/embed/${trailers[0].key}`}
              title={trailers[0].name}
              allowFullScreen
            />
          </div>
      </div>
    </div>
  );
};

export default TrailerComponent;
