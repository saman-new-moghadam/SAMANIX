import "@/components/navbar/navbar.css";
import Image from "next/image";
import { Search } from "lucide-react";

const Navbar = () => {
  return (
    <div
      className="navbar"
    >
      <div className="flex">
        <div className="flex gap-10  ">
          <Image
            src="/tmdb-logo.svg"
            alt="logo image"
            width={150}
            height={50}
          />

          <div className="nav-item-container">
            <span className="nav-item-title">Movies</span>
            <div className="nav-item-bar">
              <p>Popular</p>
              <p>Now Playing</p>
              <p>Upcoming</p>
              <p>Top Rated</p>
            </div>
          </div>

          <div className="nav-item-container">
            <span className="nav-item-title">Tv Shows</span>
            <div className="nav-item-bar">
              <p>Popular</p>
              <p>Airing Today</p>
              <p>On Tv</p>
              <p>Top Rated</p>
            </div>
          </div>

          <div className="nav-item-container">
            <span className="nav-item-title">People</span>
            <div className="nav-item-bar">
              <p>Popular</p>
            </div>
          </div>

          <div className="nav-item-container">
            <span className="nav-item-title">Awards</span>
            <div className="nav-item-bar">
              <p>Popular</p>
              <p>Upcoming</p>
            </div>
          </div>
          <div className="nav-item-container">
            <span className="nav-item-title">More</span>
            <div className="nav-item-bar">
              <p>Popular</p>
              <p>Now Playing</p>
              <p>Upcoming</p>
              <p>Top Rated</p>
            </div>
          </div>
        </div>

        <div className="flex gap-5 nav-item-container align-middle ml-auto">
          <span className="nav-item-title">Login</span>
          <span className="nav-item-title">Join TMDB</span>
          <span>
            <Search />
          </span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
