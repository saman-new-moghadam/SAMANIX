import HomeCover from "@/components/in-pages/homeCover/HomeCover";
import Navbar from "@/components/navbar/navbar";
import HomeSearch from "@/components/in-pages/searchInput/homeSearch";
import TrendingComponent from "@/components/in-pages/trending/trendingComponent";
import TrendingSkeleton from "@/components/media-secion/TrendingSkeleton";
import { Suspense } from "react";
import PopularComponent from "@/components/in-pages/popular/popular";
import LazySection from "@/components/lazySection/lazySection";
import TopRated from "@/components/in-pages/topRated/topRated";
import LeaderBoard from "@/components/in-pages/leaderboard/leaderboard";
import Footer from "@/components/footer/footer";

export default function Home() {
  return (
    <div>
      <div className="home-container">
        <Navbar />
        <HomeSearch />
        <HomeCover />
        <Suspense fallback={<TrendingSkeleton />}>
          <TrendingComponent />
        </Suspense>
        <div
          style={{ backgroundColor: "var(--vibrantDarkBlue)" }}
          className="h-[300px] mt-3 "
        ></div>

        <LazySection>
          <PopularComponent />
        </LazySection>

        <LazySection>
          <TopRated />
        </LazySection>

        <LeaderBoard />
        <Footer />
        
      </div>
    </div>
  );
}
