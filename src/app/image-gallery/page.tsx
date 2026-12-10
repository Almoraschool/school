import type { Metadata } from "next";
import { server_query_function } from "@/lib/graphql";
import GalleryClient from "@/components/gallery/GalleryClient";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Photo Gallery & Campus Life | Beersheba School Almora",
  description:
    "Browse Beersheba School Almora photos: annual day, Kumaon Mahotsav, science & art exhibitions, sports day, yoga, smart classes, labs & student celebrations.",
  keywords: [
    "Beersheba photo gallery",
    "school photo gallery Almora",
    "annual day photos Almora",
    "Kumaon Mahotsav photos",
    "sports day photos school",
    "science exhibition photos",
    "Beersheba student life",
  ],
  alternates: { canonical: "/image-gallery" },
};

interface ImageGallery {
  heading: string;
  id: string;
  banner: {
    url: string;
  };
}

interface QueryResponse {
  imageGalleries: ImageGallery[];
}

const Page = async () => {
  const query = `query MyQuery {
  imageGalleries (first: 100) {
    heading
    id
    banner {
      url
    }
  }
}`;

  // Fetch data on the server
  const result = (await server_query_function(query)) as QueryResponse;
  const images = result.imageGalleries;

  return (
    <div>
      <div className="container mx-auto p-4">
        <GalleryClient initialImages={images} />
      </div>
    </div>
  );
};

export default Page;
