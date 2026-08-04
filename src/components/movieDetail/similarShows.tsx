import { Play } from "lucide-react";


const SimilarShows = () => {
  return (
    <div className="lg:flex hidden items-center justify-between bg-[#f0f0f0] p-2 rounded-sm cursor-pointer">
      <div className="bg-[#57afd5] flex items-center text-white p-1 rounded-md gap-2">
        <Play size={17} fill="white" />
        <span className="font-medium">Watch Now</span>
      </div>
      <div className="">
        <h3 className="font-medium text-sm">Similar Shows</h3>
        <p className="text-[12px] text-right">on Apple</p>
      </div>
    </div>
  );
};

export default SimilarShows;
