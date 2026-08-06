import { NextResponse } from "next/server";
import { getMovieDetail } from "@/app/services/movie";

export async function GET(
  req: Request,
  {
    params,
  }: {
    params: Promise<{
      type: string;
      id: string;
    }>;
  }
) {
  const { type, id } = await params;

  if (type !== "movie" && type !== "tv") {
    return NextResponse.json(
      { error: "Invalid media type" },
      { status: 400 }
    );
  }

  const data = await getMovieDetail(id, type);

  return NextResponse.json(data);
}