import Image from "next/image";
import React from "react";
import Heading2 from "../heading2";
import { poppins } from "@/utils/font";
import { Button } from "../ui/button";
import Link from "next/link";

const About = () => {
  return (
    <section className="container mx-auto pt-32 lg:pt-56 pb-16 lg:pb-24 px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
      {/* Left Image Section */}
      <div className="relative group">
        {/* Dashed Border Offset Box */}
        <div className="absolute -top-6 -left-6 w-full h-full border-2 border-dashed border-[#DB2F2F] rounded-2xl opacity-20 -z-10 group-hover:-top-8 group-hover:-left-8 transition-all duration-500"></div>
        
        {/* Main Image Container */}
        <div className="relative overflow-hidden rounded-xl shadow-[0_30px_60px_rgba(0,0,0,0.1)]">
          <Image
            src={"/assets/image/WhatsApp Image 2024-08-27 at 11.18.25 PM.jpeg"}
            alt="About Beersheba School"
            width={700}
            height={700}
            className="w-full object-cover aspect-square scale-105 hover:scale-100 transition-transform duration-700"
          />
        </div>
      </div>

      {/* Right Content Section */}
      <div className="space-y-6">
        {/* Badge */}
        <div className="inline-block px-4 py-1.5 bg-[#FFEFEF] rounded-full">
          <p className={`${poppins.className} text-[#DB2F2F] text-[10px] lg:text-xs font-bold uppercase tracking-widest`}>
            Founded In 1994
          </p>
        </div>

        {/* Heading */}
        <h1 className={`${poppins.className} text-[#3B2565] text-4xl lg:text-5xl font-extrabold leading-tight`}>
          Beersheba School
        </h1>

        {/* Content Paragraph */}
        <p className="text-gray-500 text-sm lg:text-base leading-relaxed lg:leading-loose font-medium">
          Founded in 1994, in Almora by the late Shri and Smt. N. N. D. Bhatt,
          Beersheba School has evolved from 60 students to a leading educational
          institution. Our co-educational, English-medium school offers diverse
          courses including Humanities, Commerce, AI, Coding, Yoga, and Science.
          We boast modern facilities like state-of-the-art labs, a comprehensive
          library, and advanced computer labs. We are dedicated to holistic
          development, integrating sports, arts, and extracurricular activities
          to prepare students for future challenges.
        </p>

        {/* Action Button */}
        <div className="pt-4">
          <Link href={"/about"}>
            <Button size="lg" className="bg-[#3B2565] hover:bg-[#2A1a49] text-white px-8 py-6 rounded-xl text-sm font-bold shadow-xl shadow-[#3B2565]/20 hover:scale-105 transition-all duration-300 gap-3">
              Read More
              <span className="text-lg">→</span>
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;

