import Image from "next/image";
import Link from "next/link";
import React from "react";
import Heading3 from "../heading3";
import { ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const Gallery = ({
  image,
}: {
  image: {
    url: string;
  }[];
}) => {
  const displayImages = image?.slice(0, 6) || [];

  if (displayImages.length === 0) return null;

  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-10 py-16">
      <div className="text-center space-y-2 mb-10 max-w-2xl mx-auto">
        <Heading3 title="Gallery" />
        <p className="text-sm sm:text-base text-gray-500 font-medium">
          Glimpses of campus life, events, and student celebrations at Beersheba
          Almora.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayImages.map((uri, index) => (
          <div
            key={index}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[#EBE4F9] bg-[#F8F5FF] shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <Image
              src={uri.url}
              alt={`Beersheba School Gallery ${index + 1}`}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              quality={90}
            />
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          href="/image-gallery"
          className="inline-flex items-center gap-2 bg-[#3B2565] hover:bg-[#2A1a49] text-white font-semibold px-7 py-3.5 rounded-full text-sm transition-all shadow-md hover:scale-105"
        >
          <span>View Full Gallery</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
};

export default Gallery;
