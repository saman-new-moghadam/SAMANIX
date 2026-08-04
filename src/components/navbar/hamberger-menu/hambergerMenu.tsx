"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import { X } from "lucide-react";

import "@/components/navbar/hamberger-menu/hambergerMenu.css"; 


const HambergerMenu = () => {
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
          <li>Movies </li>
          <li>Tv Shows</li>
          <li>People </li>
          <li>Awards</li>
          <li>Login</li>
          <li>More</li>
          <li>Join SAMANIX</li>
        </ul>
      </div>
    </div>
  );
};

export default HambergerMenu;
