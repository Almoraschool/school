import React from "react";
import VideoCard from "./video-card";
import { Button } from "../ui/button";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import { Card, CardContent } from "../ui/card";
import { poppins } from "@/utils/font";
import { ArrowRight, Award, BookOpen, Sparkles } from "lucide-react";

// Define the Featured item type for better type safety
type FeaturedItem = {
  id: string;
  newsHeading: string;
  newsImage: { url: string };
};

const Video = ({ featured }: { featured: FeaturedItem[] }) => {
  return (
    <section className="relative bg-gradient-to-b from-[#FDFBFF] via-[#F9F6FF] to-[#FDFBFF] pt-20 pb-48 lg:pb-56 overflow-visible">
      {/* Subtle decorative background accents */}
      <div className="pointer-events-none absolute top-12 left-10 w-64 h-64 rounded-full bg-[#EBE4F9]/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-32 right-10 w-72 h-72 rounded-full bg-[#EE4D4D]/5 blur-3xl" />

      <div className="container relative z-10 mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 space-y-7 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBE4F9] text-[#3B2565] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#EE4D4D]" />
            <span>Est. 1994 • Almora, Uttarakhand</span>
          </div>

          <div className="space-y-3">
            <h2 className={`${poppins.className} font-extrabold text-[#3B2565] text-3xl sm:text-4xl lg:text-5xl leading-[1.15] tracking-tight`}>
              Leading School <br />
              <span className="text-[#EE4D4D]">in City</span> Since 1994
            </h2>
            <div className="w-16 h-1.5 bg-[#EE4D4D] rounded-full" />
          </div>

          <p className="text-gray-600 leading-relaxed text-sm sm:text-base font-medium max-w-xl">
            Empowering minds and inspiring futures for over three decades, Beersheba
            Senior Secondary School in Almora stands as a beacon of educational
            excellence—nurturing confident, compassionate, and capable learners
            through academic rigor and holistic development.
          </p>

          {/* Compact Legacy Highlights */}
          <div className="grid grid-cols-3 gap-4 pt-2 max-w-lg">
            <div className="bg-white/80 backdrop-blur-sm border border-[#EBE4F9] rounded-xl p-3.5 shadow-sm">
              <p className={`${poppins.className} text-xl lg:text-2xl font-extrabold text-[#3B2565]`}>32+</p>
              <p className="text-[11px] sm:text-xs font-semibold text-gray-500 mt-0.5">Years of Legacy</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm border border-[#EBE4F9] rounded-xl p-3.5 shadow-sm">
              <div className="flex items-center gap-1.5 text-[#3B2565]">
                <BookOpen className="w-5 h-5 text-[#EE4D4D]" />
                <p className={`${poppins.className} text-base lg:text-lg font-extrabold`}>CBSE</p>
              </div>
              <p className="text-[11px] sm:text-xs font-semibold text-gray-500 mt-1">Affiliated Curriculum</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm border border-[#EBE4F9] rounded-xl p-3.5 shadow-sm">
              <div className="flex items-center gap-1.5 text-[#3B2565]">
                <Award className="w-5 h-5 text-[#EE4D4D]" />
                <p className={`${poppins.className} text-base lg:text-lg font-extrabold`}>100%</p>
              </div>
              <p className="text-[11px] sm:text-xs font-semibold text-gray-500 mt-1">Holistic Focus</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link href={"/news-event"}>
              <Button size="lg" className="bg-[#3B2565] hover:bg-[#2A1a49] text-white px-7 py-6 rounded-full text-sm font-semibold shadow-lg shadow-[#3B2565]/15 hover:scale-105 transition-all duration-300 gap-2">
                Explore Highlights
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href={"/about"} className="text-sm font-bold text-[#3B2565] hover:text-[#EE4D4D] transition-colors px-3 py-2">
              Discover Our Story →
            </Link>
          </div>
        </div>

        {/* Right Carousel */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[380px]">
            {/* Soft card backdrop */}
            <div className="absolute -inset-3 bg-gradient-to-tr from-[#EBE4F9] via-white to-[#FFE8E8] rounded-2xl -z-10 opacity-80 blur-sm" />

            <Carousel
              className="w-full"
              opts={{
                loop: true,
              }}
            >
              <CarouselContent>
                {featured?.map((item) => (
                  <CarouselItem key={item.id}>
                    <div className="p-1.5">
                      <Card className="overflow-hidden border border-[#EBE4F9]/80 shadow-[0_20px_50px_rgba(59,37,101,0.1)] rounded-xl bg-white">
                        <CardContent className="p-0">
                          <div className="p-3.5 pb-2">
                            <div className="relative overflow-hidden rounded-lg bg-[#F8F5FF]">
                              <Image
                                src={item.newsImage.url}
                                alt={item.newsHeading}
                                width={380}
                                height={440}
                                className="w-full aspect-[4/4] object-contain"
                              />
                            </div>
                          </div>
                          <div className="px-5 pb-5 pt-2 text-center space-y-2.5">
                            <Link href={`/news-event/${item.id}`}>
                              <h3 className="text-[#3B2565] text-sm lg:text-base font-bold leading-snug line-clamp-2 hover:text-[#EE4D4D] transition-colors">
                                {item.newsHeading}
                              </h3>
                            </Link>
                            <Link
                              href={`/news-event/${item.id}`}
                              className="inline-flex items-center gap-1.5 text-[#EE4D4D] text-[11px] font-bold uppercase tracking-widest hover:gap-2.5 transition-all"
                            >
                              <span>More Details</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <div className="flex items-center justify-between mt-4 px-2">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Campus Highlights
                </span>
                <div className="flex gap-2">
                  <CarouselPrevious className="static translate-y-0 h-9 w-9 bg-white hover:bg-[#3B2565] hover:text-white text-[#3B2565] border border-[#EBE4F9] shadow-sm transition-colors" />
                  <CarouselNext className="static translate-y-0 h-9 w-9 bg-white hover:bg-[#3B2565] hover:text-white text-[#3B2565] border border-[#EBE4F9] shadow-sm transition-colors" />
                </div>
              </div>
            </Carousel>
          </div>
        </div>
      </div>

      {/* Floating Feature Cards */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-full px-4 max-w-[1400px]">
        <div className="flex justify-center items-center flex-nowrap lg:gap-5 gap-3 overflow-x-auto lg:overflow-visible pb-10 lg:pb-0">
          <VideoCard
            title="Modern Campus"
            desc="Innovative learning spaces designed for academic growth."
            source="/assets/image/icon cool-icon-l19.svg"
            link="/image-gallery/cmkc84so14wzj06pn6e4mel49"
          />
          <VideoCard
            title="Expert Faculty"
            desc="Passionate educators committed to student success."
            source="/assets/image/icon cool-icon-l22.svg"
            link="/image-gallery/cmkc83t504wy006pnooowraw3"
          />
          <VideoCard
            title="Rich Library"
            desc="Extensive resources and digital learning tools."
            source="/assets/image/icon cool-icon-l25.svg"
            link="/image-gallery/cmkc82npa4wyk07phsm8v8ekg"
          />
          <VideoCard
            title="Smart Learning"
            desc="Next-gen technology integrated into every classroom."
            source="/assets/image/icon cool-icon-l28.svg"
            link="/image-gallery/cmkc80rc04wua06pnlge9x540"
          />
        </div>
      </div>
    </section>
  );
};

export default Video;
