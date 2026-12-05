import { poppins } from "@/utils/font";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import MobileNav from "./mobile-nav";
import Nav from "./nav";

const Header = () => {
  return (
    <header
      className={`${poppins.className} sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EBE4F9] shadow-sm`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 py-2 flex justify-between items-center gap-4">
        <Link href={"/"} className="shrink-0">
          <Image
            src={"/assets/image/logo.jpg"}
            alt="Beersheba Senior Secondary School, Almora"
            width={320}
            height={85}
            className="w-48 sm:w-56 lg:w-64 h-auto object-contain"
            priority
            quality={100}
          />
        </Link>

        <MobileNav />

        <Nav />
      </div>
    </header>
  );
};

export default Header;
