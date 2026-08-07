import MediaSectionComponent from "../../media-secion/mediaSection";
import { getTrendMovies } from "@/app/services/movie";
import RefreshButton from "../../media-secion/refreshButton";

const PopularComponent = async () => {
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
    <div className="mt-3">
      <div className="container-custom">
        <MediaSectionComponent needButton={false} title="Popular" data={data.results} />
      </div>
    </div>
  );
};

export default PopularComponent;

