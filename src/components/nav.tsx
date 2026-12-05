"use client";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Message", href: "/message" },
  { label: "Academic", href: "/academics" },
  { label: "Facility", href: "/facility" },
  { label: "Photo Gallery", href: "/image-gallery" },
  { label: "Video Gallery", href: "/video-gallery" },
  { label: "TC Verify", href: "/tc-verify" },
];

const Nav = () => {
  const path = usePathname();

  return (
    <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
      <ul className="flex items-center gap-1 xl:gap-2 text-sm font-semibold">
        {navLinks.map((item) => {
          const isActive = path === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "px-3 py-2 rounded-lg transition-colors whitespace-nowrap",
                  isActive
                    ? "bg-[#F3EFFB] text-[#EE4D4D] font-bold"
                    : "text-[#3B2565] hover:bg-[#F8F5FF] hover:text-[#EE4D4D]"
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <Link
        href="/registeration"
        className={cn(
          "ml-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap shadow-sm",
          path === "/registeration"
            ? "bg-[#EE4D4D] text-white"
            : "bg-[#3B2565] hover:bg-[#2A1a49] text-white"
        )}
      >
        Register
      </Link>
    </nav>
  );
};

export default Nav;
