"use client";

import "@/components/navbar/navbar.css";
import Image from "next/image";
import { Search } from "lucide-react";
import HambergerMenu from "./hamberger-menu/hambergerMenu";
import { usePathname } from "next/navigation";
import Link from "next/link";

import { useUser } from "@clerk/nextjs";

import { UserButton } from "@clerk/nextjs";

const Navbar = () => {
  const pathname = usePathname();
  const { user } = useUser();

  return (
    <div className="navbar">
      <div
        className={
          pathname === "/" ? "container-custom" : "container-custom-pages"
        }
      >
        <div className="flex justify-between">
          <div className="flex gap-10 ">
            <Link href={"/"}>
              <Image
                src="/tmdb-logo.svg"
                alt="logo image"
                width={150}
                height={50}
              />
            </Link>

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
            {!user ? (
              <>
                <Link prefetch={false} className="nav-item-title" href={"/sign-in"}>
                  <span>Login</span>
                </Link>
                <span className="nav-item-title">Join TMDB</span>
              </>
            ) : (
              <span className="nav-item-title h-0">
                <UserButton />
              </span>
            )}

            <span>
              <Search />
            </span>
          </div>

          <HambergerMenu />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
