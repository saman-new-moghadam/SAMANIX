"use client";
import { useState } from "react";
import SearchItem from "./searchItem";
import { Movie } from "@/types/types";

const SearchItems = ({
  filterBy,
  searchResult,
}: {
  filterBy: (title: "movie" | "tv" | "person") => void;
  searchResult: { results: Movie[] } | null;
}) => {
  const [active, setActive] = useState<"movie" | "tv" | "person">("movie");

  return (
    <div className="border-r border-b border-l border-gray-200 rounded-b-lg">
      <div className="search-filters pt-2 pb-2 ">
        <SearchItem
          handleFilter={() => {
            filterBy("movie");
            setActive("movie");
          }}
          title="Movie"
          active={active === "movie" ? true : false}
          count={
            searchResult?.results.filter((item) => item.media_type === "movie")
              .length || 0
          }
        />
        <SearchItem
          handleFilter={() => {
            filterBy("tv");
            setActive("tv");
          }}
          title="Tv Shows"
          active={active === "tv" ? true : false}
          count={
            searchResult?.results.filter((item) => item.media_type === "tv")
              .length || 0
          }
        />
        {/* <SearchItem
          handleFilter={() => {
            filterBy("person");
            setActive("person");
          }}
          title="People"
          active={active === "person" ? true : false}
          count={
            searchResult?.results.filter((item) => item.media_type === "person")
              .length || 0
          }
        /> */}  
      </div>
    </div>
  );
};

export default SearchItems;
