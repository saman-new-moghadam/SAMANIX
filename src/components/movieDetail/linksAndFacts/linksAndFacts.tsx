import BlackTmdbButton from "@/components/blackTmdbButton/blackTmdbButton";
import { auth } from "@clerk/nextjs/server";
import { Keyboard, Info, Link as LinkIcon } from "lucide-react";
import Link from "next/link";
import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa6";

const LinksAndFacts = async ({
  status,
  orginalLanguage,
  budget,
  revenue,
  mediaType,
  homePage,
  voteAverage,
  social,
  keywords,
}: {
  status: string;
  orginalLanguage: string;
  budget: number | undefined;
  revenue: number | undefined;
  mediaType: "movie" | "tv" | "person";
  homePage: string;
  voteAverage: number;
  social: {
    instagram_id: string;
    facebook_id: string;
    twitter_id: string;
  } | null;
  keywords: {
    keywords?: { id: number; name: string }[];
    results?: { id: number; name: string }[];
  } | null;
}) => {
  const keywordList =
    mediaType === "movie" ? keywords?.keywords : keywords?.results;

  const instagram = social?.instagram_id
    ? `https://instagram.com/${social.instagram_id}`
    : null;

  const facebook = social?.facebook_id
    ? `https://facebook.com/${social.facebook_id}`
    : null;

  const twitter = social?.twitter_id
    ? `https://twitter.com/${social.twitter_id}`
    : null;

  function voteAverageToString(): string {
    const myNumber = Math.floor(voteAverage) * 10;
    if (myNumber >= 70) {
      return "Yes! Looking good!";
    } else if (myNumber >= 40) {
      return "Not Bad! But Also Not good.";
    } else {
      return "Bad! does not worse it.";
    }
  }

  const { userId } = await auth();

  return (
    <div className="links-movie-detail">
      <div id="links-movie-detail" className="flex mt-6 gap-4 items-center">
        <div className="flex gap-3 border-r border-r-gray-500 pr-2 *:cursor-pointer ">
          <Link href={facebook || ""}>
            <FaFacebookF className="bg-black text-white w-6 h-6 rounded-full" />
          </Link>
          <Link href={twitter || ""}>
            <FaTwitter className="w-6 h-6 rounded-full" />
          </Link>
          <Link href={instagram || ""}>
            <FaInstagram className="w-6 h-6 rounded-full" />
          </Link>
        </div>
        <Link href={homePage}>
          <LinkIcon fill="white" className="*:cursor-pointer w-6 h-6" />
        </Link>
      </div>
      <div className="mt-8 flex flex-wrap gap-5 justify-between md:flex-col md:gap-8">
        <div>
          <h3 className="text-md font-semibold">Status</h3>
          <span className="text-md">{status}</span>
        </div>

        <div>
          <h3 className="text-md font-semibold">Orginal Language</h3>
          <span className="text-md">{orginalLanguage}</span>
        </div>

        {mediaType === "movie" && (
          <>
            <div>
              <h3 className="text-md font-semibold">Budget</h3>
              <span className="text-md">${budget?.toLocaleString()}.00</span>
            </div>

            <div>
              <h3 className="text-md font-semibold">Revenue</h3>
              <span className="text-md">${revenue?.toLocaleString()}.00</span>
            </div>
          </>
        )}
      </div>

      <div className="mt-8 pb-6 border-b border-b-gray-300">
        <h3 className="text-[18px] font-semibold ">Keywords</h3>

        <div className="flex flex-wrap gap-2 mt-3">
          {keywordList?.map((item) => (
            <div
              className="bg-[rgba(0,0,0,0.1)] cursor-pointer hover:bg-[rgba(0,0,0,0.3)] px-2.5 py-1 rounded-sm text-sm"
              key={item.id}
            >
              {item.name}
            </div>
          ))}
        </div>
        {/* <hr className="mt-6 text-gray-300"/> */}
      </div>
      <div className="border-b border-b-gray-300">
        <div className="mt-8 pb-8 w-full sm:w-[60%] md:w-full">
          <h3 className="text-[18px] font-semibold">Content Score</h3>
          <div className="">
            <div className="bg-black text-white font-bold p-2 px-4 rounded-t-lg ">
              {Math.round(voteAverage) * 10}
            </div>
            <div className="rounded-b-lg bg-gray-200 text-sm p-1 px-4">
              {voteAverageToString()}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-6 ">
        {!userId && (
          <Link href={"/sign-in"}>
            <BlackTmdbButton title={"Login To Edit"} />
          </Link>
        )}
        <p className="hover:opacity-50 flex gap-2 text-sm items-center cursor-pointer opacity-70">
          <Keyboard size={16} />
          <span className="underline underline-offset-2">
            Keyboard Shortcuts
          </span>
        </p>
        {!userId && (
          <p className="flex gap-2 text-sm items-center ">
            <Info size={16} />
            <span>Login to report an issue</span>
          </p>
        )}
      </div>
    </div>
  );
};

export default LinksAndFacts;
