"use client";

import React from "react";
import VideoPlayer from "./VideoPlayer";
import Heading3 from "../heading3";
import { Video } from "lucide-react";

interface VideoGridProps {
  videos: string[];
}

const VideoGrid = ({ videos }: VideoGridProps) => {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16 space-y-10">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <Heading3 title="Video Gallery" />
        <p className="text-sm sm:text-base text-gray-500 font-medium">
          Watch highlights from school events, cultural celebrations, and
          campus activities at Beersheba Almora.
        </p>
      </div>

      {videos && videos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((url, i) => (
            <div
              key={i}
              className="bg-white border border-[#EBE4F9] rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative w-full aspect-video bg-black">
                <VideoPlayer url={url} width="100%" height="100%" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 space-y-3 bg-[#FDFBFF] border border-[#EBE4F9] rounded-xl">
          <Video className="w-10 h-10 mx-auto text-[#3B2565]/40" />
          <p className="text-gray-600 font-medium">
            No videos available at the moment.
          </p>
        </div>
      )}
    </section>
  );
};

export default VideoGrid;
