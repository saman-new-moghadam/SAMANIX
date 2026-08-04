import { tmdbFetch } from "@/app/lib/tmdb";

const DirectorAndAuthor = async ({
  id,
  mediaType,
}: {
  id: string;
  mediaType: string;
}) => {
  const credits: {
    crew: { name: string; job: string; known_for_department: string }[];
  } | null = await tmdbFetch(`/${mediaType}/${id}/credits`);
  const director =
    mediaType === "movie"
      ? credits?.crew.find((person) => person.job === "Director")
      : credits?.crew.find((person) => {
          return person.known_for_department === "Writing";
        });

  const author = credits?.crew.find((person) => person.job === "Author");

  return (
    <div className="flex justify-center md:justify-start gap-50 mt-6">
      {mediaType === "movie" ? (
        <>
          {" "}
          <div className="flex flex-col gap-1">
            <h1 className="text-md font-bold border-b-2 ">{director?.name}</h1>
            <span>{mediaType === "movie" ? "director" : "creator"}</span>
          </div>
          {author ? (
            <div className="flex flex-col gap-1">
              <h1 className="text-md font-bold border-b-2 ">{author?.name}</h1>
              <span>{mediaType === "movie" ? "Author" : "creator"}</span>
            </div>
          ) : null}
        </>
      ) : (
        <>
          <div className="flex flex-col gap-1">
            <h1 className="text-md font-bold border-b-2 ">{director?.name}</h1>
            <span>{mediaType === "movie" ? "Author" : "creator"}</span>
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-md font-bold border-b-2 ">{director?.name}</h1>
            <span>{mediaType === "movie" ? "Author" : "creator"}</span>
          </div>
        </>
      )}
    </div>
  );
};

export default DirectorAndAuthor;
