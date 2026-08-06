"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import { X } from "lucide-react";

import "@/components/navbar/hamberger-menu/hambergerMenu.css";

import { UserButton, useUser } from "@clerk/nextjs";
import Link from "next/link";

const HambergerMenu = () => {
  const { user } = useUser();
  const [isOpen, setOpen] = useState(false);
  return (
    <div className="hamberger-menu hidden">
      <Menu
        onClick={() => setOpen(!isOpen)}
        className="cursor-pointer "
        size={28}
      />
      <div
        style={{
          backgroundColor: "var(--navbarDarkBlue)",
          color: "white",
        }}
        className={`
            fixed top-0 right-0 h-dvh border-t border-l  border-white
            w-60 transition-transform
            duration-300 ease-in-out
            z-30
            ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <X className="" onClick={() => setOpen(false)} size={28} />
        <ul className="text-right navbar-mobile-res-links-container">
          <li>Movies</li>
          <Link href={'/favorites'}>
            <li>Favorites</li>
          </Link>

          {!user ? (
            <>
              <Link
                prefetch={false}
                className="nav-item-title"
                href={"/sign-in"}
              >
                <li>Login</li>
              </Link>
            </>
          ) : (
            <li className="nav-item-title h-0">
              <UserButton />
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default HambergerMenu;
