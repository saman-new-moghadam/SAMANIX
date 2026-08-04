import { getTopRatedMovie } from "@/app/services/movie";
import MediaSectionComponent from "@/components/media-secion/mediaSection";

const TopRated = async () => {
  const data = await getTopRatedMovie();
  if (data === null) {
    return null;
  }
  return (
    <div className="mt-7 ">
      <div className="container-custom">
        <MediaSectionComponent title="Top Rated" data={data.results || []} />
      </div>
    </div>
  );
};

export default TopRated;
