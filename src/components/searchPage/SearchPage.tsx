"use client";

import HomeSearch from "@/components/in-pages/searchInput/homeSearch";
import MovieSearchCard from "@/components/searchPage/MovieSearchCard";
import SearchItems from "@/components/searchPage/searchItems/searchItems";
import Link from "next/link";

import { Movie } from "@/types/types";
import { useCallback, useState } from "react";

type Props = {
  media_type: "tv" | "movie" | "person";
  searchResult: { results: Movie[] } | null;
};

const SearchPageContainer = ({ searchResult, media_type }: Props) => {
  const [results, setResults] = useState<{ results: Movie[] } | null>(
    searchResult,
  );

  const filterBy = useCallback(
    (title: "movie" | "tv" | "person") => {
      const filtered =
        searchResult?.results.filter((item) => item.media_type === title) ?? [];

      setResults({ results: filtered });
    },
    [searchResult],
  );

  return (
    <div>
      <HomeSearch />
      <div className="container-custom-pages p-3 md:p-0">
        <div className="grid grid-cols-1 md:grid-cols-13 mt-6 gap-14">
          <div className="md:col-span-3 col-span-1">
            <div className="">
              <div
                style={{ backgroundColor: "var(--lightBlue)" }}
                className="text-white rounded-t-lg p-3"
              >
                <h3 className="text-lg font-semibold ">Search Results</h3>
              </div>

              <SearchItems searchResult={searchResult} filterBy={filterBy} />

              <p className="text-md opacity-60 mt-5">
                {" "}
                Tip: You can use the y: filter to narrow your results by year.
                Example: &#39;star wars y:1977&#39;.
              </p>
            </div>
          </div>
          <div className="md:col-span-10 col-span-1">
            <div className="flex flex-col gap-4">
              {results?.results.map((item) => {
                return <MovieSearchCard key={item.id} movie={item} />;
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPageContainer;
