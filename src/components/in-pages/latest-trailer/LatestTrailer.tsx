import "./LatestTrailer.css";

import { tmdbFetch } from "@/app/lib/tmdb";
import { TrendingAPI } from "@/app/services/movie";
import ClientLatestTrailer from "./clientLatestTrailer";

const LatestTrailer = async () => {
  const data = await tmdbFetch<TrendingAPI>(
    "/movie/popular?language=en-US&page=1",
  );

  return <ClientLatestTrailer data={data} />;
};

export default LatestTrailer;
