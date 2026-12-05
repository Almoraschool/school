"use client";

import React, { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Images, ListRestart, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Heading3 from "../heading3";

interface ImageGallery {
  heading: string;
  id: string;
  banner: {
    url: string;
  };
}

interface GalleryClientProps {
  initialImages: ImageGallery[];
}

const GalleryClient = ({ initialImages }: GalleryClientProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  // Reverse once without mutating props
  const orderedImages = useMemo(
    () => [...(initialImages || [])].reverse(),
    [initialImages]
  );

  const filteredImages = useMemo(() => {
    const query = searchTerm.toLowerCase().trim();
    if (!query) return orderedImages;
    return orderedImages.filter((item) =>
      item.heading?.toLowerCase().includes(query)
    );
  }, [orderedImages, searchTerm]);

  const resetFilter = () => {
    setSearchTerm("");
  };

  return (
    <section className="py-10 lg:py-14 space-y-10">
      {/* Header & Search */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <Heading3 title="Photo Gallery" />
        <p className="text-sm sm:text-base text-gray-500 font-medium">
          Explore moments from school celebrations, academics, sports, and
          campus life at Beersheba Almora.
        </p>
      </div>

      <div className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            type="text"
            value={searchTerm}
            placeholder="Search albums by event or title..."
            className="w-full pl-10 pr-4 py-5 border-[#EBE4F9] rounded-xl bg-white focus-visible:ring-[#3B2565]"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        {searchTerm && (
          <Button
            onClick={resetFilter}
            variant="outline"
            className="rounded-xl border-[#EBE4F9] text-[#3B2565] hover:bg-[#F8F5FF] py-5 px-5 shrink-0"
          >
            <ListRestart className="w-4 h-4 mr-2" />
            Reset
          </Button>
        )}
      </div>

      {/* Album Grid */}
      {filteredImages.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((item, index) => (
            <Link
              href={`/image-gallery/${item?.id}`}
              key={item?.id}
              className="group block h-full"
            >
              <div className="h-full bg-white border border-[#EBE4F9] rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="relative aspect-[4/3] w-full bg-[#F8F5FF] overflow-hidden">
                  {item?.banner?.url && !failedIds[item.id] ? (
                    <Image
                      src={item.banner.url}
                      alt={item?.heading || "Gallery Album"}
                      fill
                      unoptimized
                      loading={index < 4 ? "eager" : "lazy"}
                      onError={() =>
                        setFailedIds((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#3B2565]/30">
                      <Images className="w-12 h-12" />
                    </div>
                  )}
                </div>
                <div className="p-4 flex flex-col flex-1 justify-between gap-2">
                  <h2 className="text-base font-bold text-[#3B2565] leading-snug line-clamp-2 group-hover:text-[#EE4D4D] transition-colors">
                    {item?.heading}
                  </h2>
                  <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#EE4D4D]">
                    View Album
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 space-y-3 bg-[#FDFBFF] border border-[#EBE4F9] rounded-xl">
          <Images className="w-10 h-10 mx-auto text-[#3B2565]/40" />
          <p className="text-gray-600 font-medium">
            No albums found matching &ldquo;{searchTerm}&rdquo;.
          </p>
          <Button
            onClick={resetFilter}
            className="bg-[#3B2565] hover:bg-[#2A1a49] text-white rounded-full px-6"
          >
            Show All Albums
          </Button>
        </div>
      )}
    </section>
  );
};

export default GalleryClient;
