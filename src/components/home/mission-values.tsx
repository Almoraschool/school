import React from "react";
import Heading3 from "../heading3";
import Image from "next/image";
import { poppins } from "@/utils/font";
import { CircleCheckBig } from "lucide-react";

const MissionAndValues = () => {
  return (
    <section className="container mx-auto pt-14 pb-24 lg:pb-40 px-6 lg:px-20 overflow-visible">
      <div className="text-center space-y-3 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <h2 className={`${poppins.className} text-[#3B2565] text-3xl lg:text-4xl font-extrabold`}>
          Vision & Our Values
        </h2>
        <div className="w-12 h-1 bg-[#EE4D4D] mx-auto rounded-full"></div>
        <p className="text-gray-500 text-xs lg:text-sm max-w-2xl mx-auto font-medium leading-relaxed">
          Nurturing the leaders of tomorrow through a balanced approach to academic excellence and moral character.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        {/* Card 1: Our Core Values (Top Left, Large) */}
        <div className="md:col-span-6 p-6 lg:p-8 rounded-xl bg-[#EBE4F9] flex flex-col justify-between shadow-sm transition-all duration-500 group">
          <div className="space-y-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-500">
              <Image
                src={"/assets/image/accountability (2) 1.png"}
                alt="Values Icon"
                width={28}
                height={28}
              />
            </div>
            <h3 className={`${poppins.className} text-[#3B2565] text-xl lg:text-2xl font-extrabold`}>
              Our Core Values
            </h3>
            <p className="text-[#3B2565]/80 text-xs lg:text-sm font-medium leading-relaxed">
              At Beersheba School, we are committed to fostering a nurturing and
              inclusive environment where every student can thrive.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 mt-6">
            <div className="px-4 py-2 bg-white/60 backdrop-blur-sm rounded-xl border border-white/40 flex items-center gap-2">
              <CircleCheckBig size={14} className="text-[#DE4848]" />
              <span className="text-[#3B2565] text-[10px] lg:text-xs font-bold">Honesty & Respect</span>
            </div>
            <div className="px-4 py-2 bg-white/60 backdrop-blur-sm rounded-xl border border-white/40 flex items-center gap-2">
              <CircleCheckBig size={14} className="text-[#DE4848]" />
              <span className="text-[#3B2565] text-[10px] lg:text-xs font-bold">Excellence</span>
            </div>
          </div>
        </div>

        {/* Card 2: Our Vision Image (Top Middle) */}
        <div className="md:col-span-3 h-[220px] md:h-auto overflow-hidden rounded-xl relative shadow-sm group">
          <Image
            src={"/assets/image/WhatsApp Image 2024-08-27 at 11.18.24 PM.jpeg"}
            alt="Vision"
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-5 left-5">
            <h4 className={`${poppins.className} text-white text-base lg:text-lg font-extrabold tracking-wider`}>
              OUR VISION
            </h4>
          </div>
        </div>

        {/* Card 3: Vision Text (Top Right) */}
        <div className="md:col-span-3 p-6 rounded-xl bg-white border border-gray-100 flex flex-col gap-4 shadow-sm">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-[#DE4848]">
            <CircleCheckBig size={20} />
          </div>
          <div className="space-y-3">
             <h3 className={`${poppins.className} text-[#3B2565] text-lg font-bold`}>Vision Details</h3>
             <p className="text-gray-500 text-[10px] lg:text-xs leading-relaxed font-medium">
               At Beersheba School, we are committed to fostering a nurturing environment.
             </p>
          </div>
        </div>

        {/* Card 4: Our Mission Image (Bottom Left) */}
        <div className="md:col-span-5 h-[220px] md:h-[280px] overflow-hidden rounded-xl relative shadow-sm group">
          <Image
            src={"/assets/image/WhatsApp Image 2024-08-27 at 11.18.24 PM (1).jpeg"}
            alt="Mission"
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-6 left-6">
            <h4 className={`${poppins.className} text-white text-lg lg:text-xl font-extrabold tracking-wider`}>
              OUR MISSION
            </h4>
          </div>
        </div>

        {/* Card 5: Our Mission Details (Bottom Right, Large Dark) */}
        <div className="md:col-span-7 p-8 lg:p-10 rounded-xl bg-[#3B2465] text-white flex flex-col justify-center gap-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          
          <div className="flex flex-col lg:flex-row gap-6 items-start relative z-10">
            <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-lg flex items-center justify-center shrink-0 border border-white/20 group-hover:scale-110 transition-transform duration-500">
               <Image src={"/assets/image/Vector-icon.png"} width={30} height={30} alt="Icon" className="invert brightness-0" />
            </div>
            <div className="space-y-4">
              <p className="text-white/80 text-xs lg:text-sm leading-relaxed font-medium">
                Our mission is to provide a comprehensive education that nurtures academic excellence, personal growth, and social responsibility.
              </p>
              <div className="flex flex-wrap gap-3">
                 <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-[9px] font-bold uppercase tracking-widest">
                   Holistic Growth
                 </div>
                 <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-[9px] font-bold uppercase tracking-widest">
                   Innovation
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default MissionAndValues;
