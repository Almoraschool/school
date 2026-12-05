import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import Heading2 from "../heading2";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";

type EventsProps = {
  blogs: Blog[];
  events: SchoolEvent[];
};

const Events = ({ blogs, events }: EventsProps) => {
  return (
    <section className="bg-gradient-to-b from-[#EDE6FA] to-[#E2D8F6] py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: News & Events */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <Heading2 title="News & Events" />
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#3B2565] hover:text-[#EE4D4D] transition-colors shrink-0"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <Carousel className="w-full" opts={{ align: "start", loop: true }}>
            <CarouselContent className="-ml-4">
              {blogs?.map((blog) => (
                <CarouselItem
                  key={blog?.id}
                  className="pl-4 basis-full sm:basis-1/2"
                >
                  <div className="bg-white border border-[#EBE4F9] rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full group">
                    <Link
                      href={`/blog/${blog?.slug}`}
                      className="relative aspect-[16/10] w-full bg-[#F8F5FF] overflow-hidden block"
                    >
                      <Image
                        src={blog?.mainImage?.url}
                        alt={blog?.title || "News & Event"}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>

                    <div className="p-5 flex flex-col flex-1 space-y-2.5">
                      <Link href={`/blog/${blog?.slug}`}>
                        <h3 className="text-[#3B2565] text-base font-bold leading-snug line-clamp-2 group-hover:text-[#EE4D4D] transition-colors">
                          {blog?.title}
                        </h3>
                      </Link>

                      <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
                        {blog?.shortDesc}
                      </p>

                      <div className="pt-2 mt-auto">
                        <Link
                          href={`/blog/${blog?.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#EE4D4D] hover:gap-2 transition-all"
                        >
                          <span>Read More</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <div className="flex justify-end gap-2 mt-5">
              <CarouselPrevious className="static translate-y-0 h-10 w-10 bg-white hover:bg-[#3B2565] hover:text-white text-[#3B2565] border border-[#EBE4F9] shadow-sm transition-colors" />
              <CarouselNext className="static translate-y-0 h-10 w-10 bg-white hover:bg-[#3B2565] hover:text-white text-[#3B2565] border border-[#EBE4F9] shadow-sm transition-colors" />
            </div>
          </Carousel>
        </div>

        {/* Right: Upcoming Events */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-2.5">
            <Heading2 title="Upcoming Events" />
          </div>

          <div className="rounded-xl bg-white border border-[#EBE4F9] shadow-md p-4 sm:p-5 max-h-[430px] overflow-y-auto space-y-3">
            {events?.length > 0 ? (
              events.map((event) => (
                <div
                  key={event?.id}
                  className="flex items-center gap-4 p-3 rounded-lg bg-[#FDFBFF] border border-[#EBE4F9] hover:border-[#3B2565]/30 hover:bg-[#F8F5FF] transition-all"
                >
                  <div className="bg-[#F8EF2E] text-[#3B2565] min-w-[88px] px-3 py-2.5 rounded-xl text-center shrink-0 shadow-sm">
                    <span className="text-sm font-extrabold leading-tight block">
                      {event?.day}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[#3B2565] text-sm sm:text-base font-bold leading-snug">
                      {event?.eventName}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-12 text-center space-y-2 text-gray-500">
                <Calendar className="w-8 h-8 mx-auto text-[#3B2565]/40" />
                <p className="text-sm font-medium">No upcoming events</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
