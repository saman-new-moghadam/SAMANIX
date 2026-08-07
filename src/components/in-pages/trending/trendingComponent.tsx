import MediaSectionComponent from "@/components/media-secion/mediaSection";
import { getTrendMovies } from "@/app/services/movie";
import "@/components/in-pages/trending/trending.css";
import RefreshButton from "@/components/media-secion/refreshButton";

const TrendingComponent = async () => {
  const data = await getTrendMovies();

  if (data === null) {
    return (
      <div className="flex flex-col justify-center items-center h-35 bg-red-400 text-white text-xl font-bold">
        turn on Your VPN.
        <RefreshButton />
      </div>
    );
  }

  return (
    <div className="all-trending-component mt-4">
      <div className="container-custom">
        <MediaSectionComponent needButton={false} title="Trending" data={data.results} />
      </div>
    </div>
  );
};

export default TrendingComponent;
