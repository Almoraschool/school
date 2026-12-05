import { poppins } from "@/utils/font";
import Image from "next/image";
import Link from "next/link";
import React from "react";

type VideoCardProps = {
  source: string;
  title: string;
  desc: string;
  link: string;
};

const VideoCard = ({ source, title, desc, link }: VideoCardProps) => {
  return (
    <Link href={`${link}`}>
      <div className="w-[200px] lg:w-[280px] h-[180px] lg:h-[220px] p-6 bg-white rounded-xl shadow-[0_4px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(59,37,101,0.06)] transition-all duration-500 hover:-translate-y-2 flex flex-col items-center justify-center gap-3 border border-gray-50/50 group shrink-0">
        <div className="p-4 rounded-lg bg-[#F8F9FB] shadow-[inset_0_2px_10px_rgba(0,0,0,0.02)] group-hover:bg-white transition-colors duration-500">
          <Image src={source} width={40} height={40} alt={title} className="w-10 h-10 opacity-80" />
        </div>
        <div className="flex flex-col items-center gap-2">
          <h5
            className={`${poppins.className} text-base lg:text-lg font-bold text-[#3B2565] transition-colors duration-300`}
          >
            {title}
          </h5>
          <div className="w-8 h-[3px] bg-[#F9D6D6] rounded-full"></div>
        </div>
        <p className="text-gray-400 text-[10px] lg:text-xs leading-relaxed text-center font-medium max-w-[160px]">
          {desc}
        </p>
      </div>
    </Link>
  );
};

export default VideoCard;
