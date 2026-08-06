import AwardBanner from "@/components/movieDetail/awardBanner/awardBanner";
import "./movie_detail.css";

import MovieDetailAndCard from "@/components/movieDetail/movie-detail-and-card";

import { notFound } from "next/navigation";
import SimilarShows from "@/components/movieDetail/similarShows";
import LinksAndFacts from "@/components/movieDetail/linksAndFacts/linksAndFacts";
import CastMovieDetail from "@/components/movieDetail/cast/cast";
import SocialMovieDetail from "@/components/movieDetail/social/social";
import { getMovieDetail } from "@/app/services/movie";
import SecondNavbar from "@/components/movieDetail/secondNavbar/secondNavbar";
import { Metadata } from "next";
import TrailerComponent from "@/components/trailer/movieTrailer";

type Props = {
  params: Promise<{ id: string; media_type: "movie" | "tv" | "person" }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { media_type, id } = await params;
  const data = await getMovieDetail(id, media_type);
  if (!data) {
    return {
      title: "Movie Detail",
    };
  }

  return {
    title: data?.movie.name ?? data?.movie.title,
  };
}

const MoveDetail = async ({
  params,
}: {
  params: Promise<{ id: string; media_type: "movie" | "tv" | "person" }>;
}) => {
  const { id, media_type } = await params;

  const data = await getMovieDetail(id, media_type);

  if (!data) return notFound();

  return (
    <>
      <SecondNavbar />

      <MovieDetailAndCard id={id} media_type={media_type} movie={data.movie} />
      <div>
        <div className="md:grid md:grid-cols-17 mt-7! container-custom-pages p-3 md:p-2 xl:p-0">
          <div className="col-span-13 md:mr-6">
            <AwardBanner />
            <CastMovieDetail credits={data.credits} />
            {data.reviews?.results.length ? (
              <SocialMovieDetail
                mediaType={media_type}
                id={id}
                reviews={data.reviews}
              />
            ) : null}
            <TrailerComponent media_type={media_type} id={data.movie.id} />
          </div>
          <div className="col-span-4 ml-3  ">
            <SimilarShows />
            <LinksAndFacts
              social={data.social}
              keywords={data.keywords}
              status={data.movie.status}
              orginalLanguage={data.movie.original_language}
              budget={data.movie.budget}
              revenue={data.movie.revenue}
              mediaType={media_type}
              homePage={data.movie.homepage}
              voteAverage={data.movie.vote_average}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default MoveDetail;
