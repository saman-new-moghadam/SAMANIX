"use client";

import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import SearchItem from "./searchItem";
import LoadingSpinner from "../../lodings/loadingSpinner";
import { useTrending } from "@/hooks/trending";
import { usePathname } from "next/navigation";
const HomeSearch = () => {
  const pathname = usePathname(); 

  const [isFocused, setIsFocused] = useState(false);
  const [searchTitle, setSearchTitle] = useState("");
  const searchRef = useRef<HTMLDivElement>(null);

  const { loading, trending, error, fetchTrending, search } = useTrending();

  function handleFocus() {
    setIsFocused(true);

    if (loading || trending.length) return;

    fetchTrending();
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setSearchTitle(value);
    search(value);
  }

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    }

    document.addEventListener("pointerdown", handleClickOutside);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={searchRef} className="border-gray-200 border-b-2 relative p-0!">
      <div className={ pathname === "/" ?`container-custom`: "container-custom-pages"}>
        <div className="flex items-center">
          <div className="w-[70%] flex gap-6 py-3">
            <Search size={20} />

            <input
              onFocus={handleFocus}
              onChange={handleChange}
              value={searchTitle}
              type="text"
              className="outline-0 w-full"
              placeholder="Search For A Movie, Tv, Show, Person..."
            />
          </div>

          <div role="status" className="w-[30%] flex justify-end py-2">
            {loading && <LoadingSpinner />}
          </div>
        </div>

        {error && (
          <div role="alert">
            <div className="bg-red-500 text-white font-bold rounded-t px-4 py-2">
              Error on Fetching
            </div>

            <div className="border border-t-0 border-red-400 rounded-b bg-red-100 px-4 py-3 text-red-700">
              <p>Can not fetch from server. please turn on your VPN.</p>
            </div>
          </div>
        )}
      </div>

      {isFocused && (
        <div className="absolute w-full z-10 bg-white p-0!">
          {trending.map((item) => {
            return (
              <a
                
                key={item.id}
                href={`/search/${item.media_type}?q=${item.name ?? item.title ?? "Unknown"}`}
              >
                <SearchItem title={item.name ?? item.title ?? "Unknown"} />
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default HomeSearch;
