"use client";

import "./LatestTrailer.css";

import { tmdbFetch } from "@/app/lib/tmdb";
import { TrendingAPI } from "@/app/services/movie";
import Carousel from "@/components/Carousel/Carousel";
import { LatestContext } from "@/context/latestTrailerContext";
import { useContext, useEffect, useState } from "react";

const LatestTrailer = () => {
  const [data, setData] = useState<TrendingAPI | null>(null);

  const context = useContext(LatestContext);

  useEffect(() => {
    async function getFetch() {
      const data = await tmdbFetch<TrendingAPI>(
        "/movie/popular?language=en-US&page=1",
      );

      setData(data);
    }

    getFetch();
  }, []);

  const backdrop = context?.selectedMovie?.backdrop_path;

  return (
    <div className="h-[346px] mt-3 p-3 latest-trailer-container">
      <div
        key={backdrop}
        className="latest-trailer-bg"
        style={
          backdrop
            ? {
                backgroundImage: `url(https://image.tmdb.org/t/p/w1280${backdrop})`,
              }
            : {
                backgroundColor: "var(--vibrantDarkBlue)",
              }
        }
      />

      <div className="overlay" />

      <div className="mt-4 latest-trailer-content-container">
        <div className="container-custom text-white">
          <Carousel data={data?.results || []} title="Latest Trailer" />
        </div>
      </div>
    </div>
  );
};

export default LatestTrailer;