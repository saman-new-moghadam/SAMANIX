"use client";

import { useRef, useState } from "react";

type TrendingItem = {
  id: number;
  title?: string;
  name?: string;
  media_type: "movie" | "tv" | "person";
};

export function useTrending() {
  const [loading, setLoading] = useState(false);
  const [trending, setTrending] = useState<TrendingItem[]>([]);
  const [error, setError] = useState<Error | null>(null);

  const loadingRef = useRef(false);

  async function fetchTrending() {
    try {
      if (loadingRef.current) return;

      loadingRef.current = true;
      setLoading(true);
      

      const response = await fetch(
        `https://api.themoviedb.org/3/trending/all/day?api_key=${process.env.NEXT_PUBLIC_API_KEY}`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch trending data");
      }

      const data = await response.json();

      setTrending(data.results.slice(0, 10));
      setError(null);
    } catch (error) {
      if (error instanceof Error) {
        setError(error);
      } else {
        setError(new Error("Unknown error"));
      }
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }

  const controller = useRef<AbortController | null>(new AbortController());
  async function search(query: string) {
    setLoading(true); 
    controller.current?.abort();

    controller.current = new AbortController();

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/multi?api_key=${process.env.NEXT_PUBLIC_API_KEY}&query=${query}`,
        {
          signal: controller.current.signal,
        },
      );

      if (!response.ok) {
        throw new Error("Failed to fetch trending data");
      }

      const data: { results: TrendingItem[] } = await response.json();
      setTrending(data.results.slice(0, 10));
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return; 
      }
      setError(new Error("somthing went wrong."));
    } finally {
      setLoading(false); 
    }
  }

  return { loading, error, trending, fetchTrending, search };
}
