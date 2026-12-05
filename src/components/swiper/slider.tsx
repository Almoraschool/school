"use client";

import React, { useState } from "react";
import Pagination from "./pagination";
import { Button } from "../ui/button";
import { poppins } from "@/utils/font";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";

const slides = [
  {
    badge: "CBSE Affiliated • Est. 1994 • Almora",
    subtitle:
      "Empowering students with knowledge, values, and skills for a brighter future.",
  },
  {
    badge: "Holistic Education • Modern Campus",
    subtitle:
      "Cultivating adaptability, curiosity, and resilience to thrive in a changing world.",
  },
  {
    badge: "Academic Excellence • Character Building",
    subtitle:
      "Nurturing confident, compassionate leaders ready to make a meaningful impact.",
  },
];

const Slider = ({
  source,
}: {
  source: {
    homeVideoBanner: {
      url: string;
    }[];
  };
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative w-full mx-auto overflow-hidden">
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div key={index} className="relative min-w-full">
            <video
              src={source?.homeVideoBanner[index]?.url}
              width={800}
              height={700}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-[420px] sm:h-[480px] lg:h-[560px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1E1138]/75 via-[#3B2565]/60 to-[#1E1138]/85 px-6 flex flex-col justify-center items-center text-center text-white">
              <div className="max-w-4xl mx-auto space-y-5">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-white/95">
                  <GraduationCap className="w-3.5 h-3.5 text-[#EE4D4D]" />
                  <span>{slide.badge}</span>
                </div>

                <h1
                  className={`${poppins.className} font-extrabold tracking-tight leading-tight`}
                >
                  <span className="block text-xs sm:text-sm uppercase tracking-[0.25em] text-white/80 font-semibold mb-2">
                    Welcome To
                  </span>
                  <span className="block text-2xl sm:text-4xl lg:text-5xl xl:text-6xl text-white drop-shadow-sm">
                    Beersheba Senior Secondary School
                  </span>
                  <span className="inline-block mt-2 text-base sm:text-xl font-bold tracking-[0.2em] uppercase text-[#FF7A7A]">
                    Almora
                  </span>
                </h1>

                <p className="text-white/85 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto font-medium leading-relaxed">
                  {slide.subtitle}
                </p>

                <div className="flex flex-wrap justify-center items-center gap-4 pt-2">
                  <Link href={"/registeration"}>
                    <Button
                      size="lg"
                      className="bg-[#EE4D4D] hover:bg-[#d63b3b] text-white rounded-full px-7 py-6 text-sm font-semibold shadow-lg shadow-[#EE4D4D]/30 hover:scale-105 transition-all duration-300 gap-2"
                    >
                      Join Our School
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href={"/about"}>
                    <Button
                      size="lg"
                      variant="outline"
                      className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-md rounded-full px-7 py-6 text-sm font-semibold hover:scale-105 transition-all duration-300"
                    >
                      Learn About Us
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Pagination currentIndex={currentIndex} goToSlide={goToSlide} />
    </div>
  );
};

export default Slider;
