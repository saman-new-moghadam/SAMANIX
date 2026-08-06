import { tmdbFetch } from "@/app/lib/tmdb";
import SearchPageContainer from "@/components/searchPage/SearchPage";

import { Movie } from "@/types/types";

import { notFound } from "next/navigation";


export const metadata = {
  title: "Search Movies",
};

const SearchPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ media_type: "movie" | "tv" | "person" }>;
  searchParams: Promise<{ q: string }>;
}) => {
  const { q } = await searchParams;
  const { media_type } = await params;

  if (
    media_type !== "movie" &&
    media_type !== "tv" &&
    media_type !== "person"
  ) {
    return notFound();
  }

  const myLink = `/search/multi`;

  const searchResult = await tmdbFetch<{ results: Movie[] }>(myLink, {
    query: q,
  });

  if (!searchResult) {
    return notFound(); 
  } 

  return <SearchPageContainer searchResult={searchResult} media_type={media_type} />
  
};

export default SearchPage;
