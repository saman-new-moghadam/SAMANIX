import { NextResponse } from "next/server";
import { tmdbFetch } from "@/app/lib/tmdb";

export async function GET() {
  const data = await tmdbFetch("/trending/all/day");

  return NextResponse.json(data);
}