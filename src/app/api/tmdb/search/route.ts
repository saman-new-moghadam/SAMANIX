import { NextResponse } from "next/server";
import { tmdbFetch } from "@/app/lib/tmdb";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const query = searchParams.get("query");

  if (!query) {
    return NextResponse.json({ results: [] });
  }

  const data = await tmdbFetch(
    `/search/multi?query=${query}`
  );

  return NextResponse.json(data);
}