import { CastMember } from "@/types/types";
import Image from "next/image";

const CastCard = ({ actor }: { actor: CastMember }) => {
  const imageLink = `https://image.tmdb.org/t/p/w300${actor.profile_path}`;
  return (
    <div className="shrink-0 w-[140px] h-[266px] border-1 border-gray-200 rounded-md">
      {actor.profile_path ? (
        <Image
          className="w-[138px] h-[175px] rounded-t-md"
          unoptimized
          alt={actor.name}
          width={185}
          height={200}
          src={imageLink}
        />
      ) : (
        <>
          <div className="w-[138px] h-[175px] bg-gray-300"></div>
          <div className="p-2">
            <h1 className="text-md font-semibold ">{actor.name}</h1>
            <h5 className="text-sm">{actor.character}</h5>
          </div>
        </>
      )}

      <div className="p-2">
        <h1 className="text-md font-semibold ">{actor.name}</h1>
        <h5 className="text-sm">{actor.character}</h5>
      </div>
    </div>
  );
};

export default CastCard;
