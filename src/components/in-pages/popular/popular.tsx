import MediaSectionComponent from "../../media-secion/mediaSection";
import { getPopularMovie } from "@/app/services/movie";
import RefreshButton from "../../media-secion/refreshButton";

const PopularComponent = async () => {
  const data = await getPopularMovie();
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
        <MediaSectionComponent title="Popular" data={data.results} />
      </div>
    </div>
  );
};

export default PopularComponent;

// "use client";

// import MediaSectionComponent from "../media-secion/mediaSection";
// import { getPopularMovie } from "@/app/services/movie";
// import RefreshButton from "../media-secion/refreshButton";
// import { useEffect, useState } from "react";
// import { Movie } from "@/types/types";
// import TrendingSkeleton from "../media-secion/TrendingSkeleton";

// const PopularComponent = () => {
//   const [data, setData] = useState<Movie[]>([]);
//   const [isLoading, setLoading] = useState(true);
//   const [error, setError] = useState(false);

//   useEffect(() => {
//     async function getData() {
//       try {
//         setLoading(true);
//         setError(false);

//         const res = await getPopularMovie();

//         if (res?.results) {
//           setData(res.results);
//         } else {
//           setError(true);
//         }
//       } catch (e) {
//         setError(true);
//       } finally {
//         setLoading(false);
//       }
//     }

//     getData();
//   }, []);

//   if (error) {
//     return (
//       <div className="flex flex-col justify-center items-center h-35 bg-red-400 text-white text-xl font-bold">
//         turn on Your VPN.
//         <RefreshButton />
//       </div>
//     );
//   }

//   return (
//     <div className="mt-3">
//       {isLoading ? (
//         <TrendingSkeleton />
//       ) : (
//         <MediaSectionComponent title="Popular" data={data} />
//       )}
//     </div>
//   );
// };

// export default PopularComponent;
