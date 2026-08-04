import { Review } from "@/types/types";
import { ThumbsUp } from "lucide-react";

const CommentMovieDetail = ({ comment }: { comment: Review | null }) => {
  const date = new Date(comment?.created_at ?? "");

  const formatted = date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="">
      <div className="w-full p-4 flex flex-col justify-center gap-4 border-b border-b-gray-300">
        <div className="flex gap-4 items-center">
          <div className="w-11 h-11 bg-gray-300 rounded-full"></div>
          <div className="flex flex-col">
            <h1 className="text-lg font-bold">
              A Review By {comment?.author_details.username}
            </h1>
            <span className="text-sm text-gray-400">
              Written by{" "}
              <span className="text-gray-800">{comment?.author}</span> on{" "}
              {formatted}
            </span>
          </div>
        </div>
        <div>{comment?.content}</div>
      </div>

      <div className=" flex justify-between p-4">
        <div className="flex gap-1 cursor-pointer">
          <ThumbsUp fill="black" /> <span>11</span>
        </div>

        <div className="flex font-bold gap-3 *:cursor-pointer *:hover:text-gray-500 *:hover:underline">
            <span>Ignore</span>
            <span>View</span>
        </div>
      </div>
    </div>
  );
};

export default CommentMovieDetail;
