"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import SearchItem from "./searchItem";
import LoadingSpinner from "../../lodings/loadingSpinner";
import { useTrending } from "@/hooks/trending";

const HomeSearch = () => {
  const [isFocused, setIsFocused] = useState(false);
  const [searchTitle, setSearchTitle] = useState("");
  const { loading, trending, error, fetchTrending, search } = useTrending();

  function handleFocus() {
    setIsFocused(true);
    if (loading || trending.length) return;
    fetchTrending();
  }

  function handleBlur() {
    setIsFocused(false);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setSearchTitle(value);
    search(value);
  }

  return (
    <div className=" border-gray-200 border-b-2 relative p-0!">
      <div className="flex items-center px-37.5 ">
        <div className="w-[70%] flex gap-6  py-3 ">
          <Search size={20} className="" />
          <input
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={handleChange}
            value={searchTitle}
            type="text"
            className=" outline-0 w-full"
            placeholder="Search For A Movie, Tv, Show, Person..."
          />
        </div>
        <div role="status" className=" w-[30%] flex justify-end  py-2 ">
          {loading && <LoadingSpinner />}
        </div>
      </div>

      {isFocused ? (
        <div className="absolute w-full z-10 bg-white p-0!">
          {trending.map((item) => {
            return (
              <SearchItem
                title={item.name ?? item.title ?? "Unknown"}
                key={item.id}
              />
            );
          })}
        </div>
      ) : null}

      {error ? (
        <div role="alert">
          <div className="bg-red-500 text-white font-bold rounded-t px-4 py-2">
            Error on Fetching
          </div>
          <div className="border border-t-0 border-red-400 rounded-b bg-red-100 px-4 py-3 text-red-700">
            <p>Can not fetch from server. please turn on your VPN.</p>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default HomeSearch;
