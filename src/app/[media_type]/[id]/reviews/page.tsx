import { getMovieDetail } from "@/app/services/movie";
import BlackTmdbButton from "@/components/blackTmdbButton/blackTmdbButton";
import SecondNavbar from "@/components/movieDetail/secondNavbar/secondNavbar";
import CommentMovieDetail from "@/components/movieDetail/social/comment";
import { auth } from "@clerk/nextjs/server";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ id: string; media_type: "movie" | "tv" | "person" }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const {media_type, id} = await params; 
  const data = await getMovieDetail(id, media_type);
  if (!data) {
  return {
    title: "Movie Detail",
  };
}

  return {
    title: data?.movie.name ?? data?.movie.title
  }
  
}

const ReviewsPage = async ({
  params,
}: Props) => {
  const { id, media_type } = await params;
  const data = await getMovieDetail(id, media_type);

  function getYear(date: string) {
    if (date) {
      const myDate = date.split("-");
      return myDate[0];
    }
    return "????";
  }

  if (!data?.movie) return notFound();
  const {userId} = await auth();
  return (
    <div className="mt-10">

      <div className="h-[117px] bg-gray-700 flex items-center text-white ">
        <div className="container-custom-pages flex items-center gap-6 p-3">
          <Image
            unoptimized
            src={`https://image.tmdb.org/t/p/w500/${data?.movie.poster_path}`}
            alt="Movie Image"
            width={58}
            height={87}
            className="h-full rounded-lg shrink-0 movie-detail-image"
          />
          <div>
            <h1 className="text-2xl md:text-4xl font-bold">
              {data?.movie.name || data?.movie.title}(
              {getYear(data?.movie.release_date ?? data?.movie.first_air_date)})
            </h1>
            <Link
              className="text-xl md:text-lg hover:text-gray-300 hover:underline underline-offset-4"
              href={`/${media_type}/${id}`}
            >
              Back to main
            </Link>
          </div>
        </div>
      </div>

      <div className="container-custom-pages ">
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="col-span-2 ">
            <div className="mt-8 flex justify-center">
              {!userId && <Link href={'/sign-in'}><BlackTmdbButton title={"Write Review"} /> </Link>}
            </div>
          </div>
          <div className="col-span-10 flex flex-col gap-4 mt-8 p-2">
            {data.reviews?.results.length ? data?.reviews?.results.map((comment, index) => {
              return (
                <div className="border border-gray-300 rounded-xl" key={index}>
                  <CommentMovieDetail comment={comment} />
                </div>
              );
            }): <h1>There is No Review</h1>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewsPage;
