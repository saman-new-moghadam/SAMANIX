import HomeCover from "@/components/in-pages/homeCover/HomeCover";
import HomeSearch from "@/components/in-pages/searchInput/homeSearch";
import TrendingComponent from "@/components/in-pages/trending/trendingComponent";
import TrendingSkeleton from "@/components/media-secion/TrendingSkeleton";
import { Suspense } from "react";
import PopularComponent from "@/components/in-pages/popular/popular";
import LazySection from "@/components/lazySection/lazySection";
import TopRated from "@/components/in-pages/topRated/topRated";
import LeaderBoard from "@/components/in-pages/leaderboard/leaderboard";
import LatestTrailer from "@/components/in-pages/latest-trailer/LatestTrailer";
import { LatestContextProvider } from "@/context/latestTrailerContext";

export default function Home() {
  return (
    <div>
      <div className="home-container">
        
        <HomeSearch />
        <HomeCover />
        <Suspense fallback={<TrendingSkeleton />}>
          <TrendingComponent />
        </Suspense>
        <LatestContextProvider>
          <LatestTrailer />
        </LatestContextProvider>

        <LazySection>
          <PopularComponent />
        </LazySection>

        <LazySection>
          <TopRated />
        </LazySection>

        <LeaderBoard />
      </div>
    </div>
  );
}
