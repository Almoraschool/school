import { server_query_function } from "@/lib/graphql";
import { gql } from "graphql-request";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import AlbumLightboxGrid from "@/components/gallery/AlbumLightboxGrid";
import { ArrowLeft, Images } from "lucide-react";

export const revalidate = 300;

const Page = async (props: { params: Promise<{ id: string }> }) => {
  const { id } = await props.params;
  const query = gql`
    query MyQuery {
      imageGallery(where: { id: "${id}" }) {
        heading
        banner {
          url
        }
        images {
          url
        }
      }
    }
  `;

  const { imageGallery } = (await server_query_function(query)) as {
    imageGallery: {
      heading: string;
      banner: {
        url: string;
      };
      images: Array<{
        url: string;
      }>;
    };
  };

  const images = imageGallery?.images || [];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-10 py-10 space-y-8">
      <div>
        <Link
          href="/image-gallery"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#3B2565] hover:text-[#EE4D4D] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Photo Gallery</span>
        </Link>
      </div>

      {/* Album Hero Banner */}
      <div className="relative h-64 sm:h-80 lg:h-96 w-full rounded-xl overflow-hidden shadow-md border border-[#EBE4F9] bg-[#F8F5FF]">
        {imageGallery?.banner?.url && (
          <Image
            src={imageGallery.banner.url}
            alt={imageGallery?.heading || "Gallery Album"}
            fill
            priority
            unoptimized
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1138]/85 via-[#3B2565]/30 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
            {imageGallery?.heading}
          </h1>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold w-fit">
            <Images className="w-3.5 h-3.5" />
            {images.length} {images.length === 1 ? "Photo" : "Photos"}
          </span>
        </div>
      </div>

      {/* Lightbox Photo Grid */}
      <AlbumLightboxGrid
        images={images}
        heading={imageGallery?.heading || "Gallery"}
      />
    </div>
  );
};

export default Page;
