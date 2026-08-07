import { Review } from "@/types/types";
import CommentMovieDetail from "./comment";
import Link from "next/link";

const SocialMovieDetail = async({ reviews, id, mediaType }: {reviews: {results: Review[]} | null, id: string, mediaType: "movie" | "tv" | "person"} ) => {
    return ( <div id="social-movie-detail" className="mt-7">
        <h1 className="text-2xl font-bold">Social</h1>

        <div className="border border-gray-300 p-1 rounded-xl mt-5">
            <CommentMovieDetail comment={reviews?.results.at(0) ?? null} />
        </div>

        <Link 
            href={`/${mediaType}/${id}/reviews`} 
            className="
            mt-5 text-lg font-semibold 
            underline underline-offset-2 
            cursor-pointer hover:text-gray-400
            ">Read All Reviews</Link>

    </div> );
}
 
export default SocialMovieDetail;