import { getTopRatedMovie } from "@/app/services/movie";
import MediaSectionComponent from "@/components/media-secion/mediaSection";

const TopRated = async () => {
    const data = await getTopRatedMovie(); 
    return ( <div className="mt-7 ">
        <MediaSectionComponent title="Top Rated" data={data?.results || []} />
    </div> );
}
 
export default TopRated;