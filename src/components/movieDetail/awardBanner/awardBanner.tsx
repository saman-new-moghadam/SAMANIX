import "./awardBanner.css";
import { Anton } from "next/font/google";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
});

const AwardBanner = () => {
  return (
    <div className="pb-6 border-b border-b-gray-300 award-banner-real-container">
      <div
        className={`${anton.className} award-banner-container text-white w-full p-2 py-3 rounded-xl flex items-center gap-6 cursor-pointer `}
      >
        <span className="text-4xl ml-6">AWARDS</span>
        <div className="flex items-center gap-6 text-md hover:*:underline hover:*:cursor-pointer underline-offset-4 ">
          <span>1 Win</span>
          |
          <span >1 Nomination</span>
        </div>
      </div>
    </div>
  );
};

export default AwardBanner;
