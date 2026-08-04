import MediaSectionComponent from "@/components/media-secion/mediaSection";
import { Credits } from "@/types/types";

const CastMovieDetail = async ({

  credits
}: {

  credits: Credits | null
}) => {
  return (
    <div className="mt-6 border-b border-b-gray-300 pb-6 overflow-y-hidden">
      <MediaSectionComponent title="Top Billed Cast" needButton={false} data={credits?.cast ?? []} />
    </div>
  );
};

export default CastMovieDetail;
