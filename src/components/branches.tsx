import React from "react";
import Heading3 from "./heading3";
import Image from "next/image";
import { poppins } from "@/utils/font";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

const branches = [
  {
    name: "Beersheba Senior Secondary School",
    city: "Haldwani",
    href: "https://www.beershebaschool.in/",
    logo: "/assets/image/haldwani (1).png",
  },
  {
    name: "Beersheba Senior Secondary School",
    city: "Almora",
    href: "https://www.beershebaalmora.in/",
    logo: "/assets/image/haldwani (1).png",
  },
  {
    name: "NNDM Beershiva School",
    city: "Ranikhet",
    href: "https://www.beershiva.in/",
    logo: "/assets/image/BEERSHIBA SCHOOL (2).jpg",
  },
  {
    name: "Beershiva School",
    city: "Chaukhutia",
    href: "https://www.beershivachaukhutia.in/",
    logo: "/assets/image/BEERSHIBA SCHOOL (2).jpg",
  },
];

const Branches = () => {
  return (
    <section className="bg-gradient-to-b from-[#EDE6FA] to-[#E2D8F6] py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center space-y-3 mb-12">
          <Heading3 title="Our Branches" />
          <p className="text-sm sm:text-base text-[#3B2565]/75 max-w-xl mx-auto font-medium">
            Extending our legacy of quality education across Uttarakhand.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {branches.map((branch) => (
            <Link
              key={branch.city}
              href={branch.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full"
            >
              <div className="h-full rounded-xl bg-white border border-[#EBE4F9] p-7 flex flex-col items-center text-center shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                <div className="w-20 h-20 rounded-lg bg-[#F8F5FF] border border-[#EBE4F9] p-3 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300">
                  <Image
                    src={branch.logo}
                    alt={`${branch.name}, ${branch.city}`}
                    width={80}
                    height={80}
                    className="w-full h-full object-contain"
                  />
                </div>

                <h5
                  className={`${poppins.className} text-base lg:text-lg text-[#3B2565] font-bold leading-snug mb-3`}
                >
                  {branch.name}
                </h5>

                <div className="mt-auto pt-3 space-y-3 w-full flex flex-col items-center">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F8F5FF] text-[#3B2565] text-xs font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-[#EE4D4D]" />
                    {branch.city}
                  </span>

                  <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#EE4D4D] group-hover:gap-1.5 transition-all">
                    Visit Campus
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Branches;
