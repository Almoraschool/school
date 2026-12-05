import React from "react";
import Heading3 from "../heading3";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import { poppins } from "@/utils/font";
import { Button } from "../ui/button";
import Heading2 from "../heading2";

const Academics = () => {
  return (
    <section className="container mx-auto py-24 px-6 lg:px-20 overflow-visible">
      {/* Header Section */}
      <div className="text-center space-y-4 mb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <h2 className={`${poppins.className} text-[#3B2565] text-4xl lg:text-5xl font-extrabold`}>
          Academics
        </h2>
        <div className="w-12 h-1 bg-[#EE4D4D] mx-auto rounded-full"></div>
        <p className="text-gray-500 text-sm lg:text-base max-w-2xl mx-auto font-medium leading-relaxed">
          A legacy of excellence in education, nurturing students from their early years through high school graduation.
        </p>
      </div>

      <div className="flex justify-center">
        <Tabs defaultValue="early-years" className="w-full">
          {/* Custom Styled TabsList - Mobile Responsive Scroll */}
          <div className="flex justify-center mb-12 w-full overflow-hidden">
            <TabsList className="bg-[#F3EFFF] p-1.5 h-auto rounded-full shadow-inner flex flex-nowrap overflow-x-auto scrollbar-hide justify-start lg:justify-center gap-1.5 max-w-full">
              <TabsTrigger 
                value="early-years" 
                className="px-5 lg:px-8 py-2.5 lg:py-4 whitespace-nowrap data-[state=active]:bg-[#3B2565] data-[state=active]:text-white rounded-full text-[#3B2565] font-bold text-xs lg:text-base transition-all duration-300"
              >
                EARLY YEARS
              </TabsTrigger>
              <TabsTrigger 
                value="elementry-school" 
                className="px-5 lg:px-8 py-2.5 lg:py-4 whitespace-nowrap data-[state=active]:bg-[#3B2565] data-[state=active]:text-white rounded-full text-[#3B2565] font-bold text-xs lg:text-base transition-all duration-300"
              >
                ELEMENTARY
              </TabsTrigger>
              <TabsTrigger 
                value="middle-school" 
                className="px-5 lg:px-8 py-2.5 lg:py-4 whitespace-nowrap data-[state=active]:bg-[#3B2565] data-[state=active]:text-white rounded-full text-[#3B2565] font-bold text-xs lg:text-base transition-all duration-300"
              >
                MIDDLE SCHOOL
              </TabsTrigger>
              <TabsTrigger 
                value="high-school" 
                className="px-5 lg:px-8 py-2.5 lg:py-4 whitespace-nowrap data-[state=active]:bg-[#3B2565] data-[state=active]:text-white rounded-full text-[#3B2565] font-bold text-xs lg:text-base transition-all duration-300"
              >
                HIGH SCHOOL
              </TabsTrigger>
              <TabsTrigger 
                value="examination" 
                className="px-5 lg:px-8 py-2.5 lg:py-4 whitespace-nowrap data-[state=active]:bg-[#3B2565] data-[state=active]:text-white rounded-full text-[#3B2565] font-bold text-xs lg:text-base transition-all duration-300"
              >
                EXAMINATION
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="max-w-6xl mx-auto">
            {/* Early Years Content */}
            <TabsContent value="early-years" className="focus-visible:ring-0">
              <div className="bg-white rounded-xl shadow-[0_30px_80px_rgba(59,37,101,0.06)] p-6 lg:p-14 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center border border-gray-50">
                {/* Text Content - Order 1 on Mobile, 2 on Desktop */}
                <div className="space-y-6 text-center lg:text-left order-1 lg:order-2">
                  <div className="inline-block px-4 py-1.5 bg-[#FFEFEF] rounded-full">
                    <p className={`${poppins.className} text-[#DB2F2F] text-[10px] lg:text-xs font-bold uppercase tracking-widest`}>
                      Nursery & Kindergarten
                    </p>
                  </div>
                  <h3 className={`${poppins.className} text-[#3B2565] text-3xl lg:text-5xl font-extrabold`}>Early Years</h3>
                  <p className="text-gray-500 text-sm lg:text-base leading-relaxed lg:leading-loose font-medium px-2 lg:px-0">
                    In our Early Years program, we focus on providing a nurturing
                    and stimulating environment for young learners. Through
                    play-based learning and structured activities, we lay the
                    foundation for cognitive, social, and emotional development.
                  </p>
                  <div className="flex flex-wrap justify-center lg:justify-start gap-3 lg:gap-4 pt-4">
                    <div className="px-4 lg:px-5 py-2 lg:py-2.5 bg-gray-50 rounded-full flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-red-400"></div>
                      <span className="text-[#3B2565] text-[10px] lg:text-xs font-bold uppercase tracking-wider">Holistic Growth</span>
                    </div>
                    <div className="px-4 lg:px-5 py-2 lg:py-2.5 bg-gray-50 rounded-full flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                      <span className="text-[#3B2565] text-[10px] lg:text-xs font-bold uppercase tracking-wider">Expert Faculty</span>
                    </div>
                  </div>
                </div>
                {/* Image Content - Order 2 on Mobile, 1 on Desktop */}
                <div className="relative overflow-hidden rounded-xl shadow-xl order-2 lg:order-1">
                  <Image
                    src={"/assets/image/early years alm.jpg"}
                    alt="Early Years"
                    width={600}
                    height={600}
                    className="w-full h-[300px] lg:h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </TabsContent>

            {/* Elementary School Content */}
            <TabsContent value="elementry-school" className="focus-visible:ring-0">
              <div className="bg-white rounded-xl shadow-[0_30px_80px_rgba(59,37,101,0.06)] p-6 lg:p-14 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center border border-gray-50">
                <div className="space-y-6 text-center lg:text-left order-1 lg:order-2">
                  <div className="inline-block px-4 py-1.5 bg-[#FFEFEF] rounded-full">
                    <p className={`${poppins.className} text-[#DB2F2F] text-[10px] lg:text-xs font-bold uppercase tracking-widest`}>
                      Primary Education
                    </p>
                  </div>
                  <h3 className={`${poppins.className} text-[#3B2565] text-3xl lg:text-5xl font-extrabold`}>Elementary</h3>
                  <p className="text-gray-500 text-sm lg:text-base leading-relaxed lg:leading-loose font-medium px-2 lg:px-0">
                    At Beersheba School&apos;s Elementary School, we strive to
                    ignite curiosity and passion for knowledge. Our curriculum
                    blends academic rigor with creative exploration.
                  </p>
                  <div className="flex flex-wrap justify-center lg:justify-start gap-3 lg:gap-4 pt-4">
                    <div className="px-4 lg:px-5 py-2 lg:py-2.5 bg-gray-50 rounded-full flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-red-400"></div>
                      <span className="text-[#3B2565] text-[10px] lg:text-xs font-bold uppercase tracking-wider">Academics</span>
                    </div>
                    <div className="px-4 lg:px-5 py-2 lg:py-2.5 bg-gray-50 rounded-full flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                      <span className="text-[#3B2565] text-[10px] lg:text-xs font-bold uppercase tracking-wider">Creativity</span>
                    </div>
                  </div>
                </div>
                <div className="relative overflow-hidden rounded-xl shadow-xl order-2 lg:order-1">
                  <Image
                    src={"/assets/image/elementary alm.jpg"}
                    alt="Elementary"
                    width={600}
                    height={600}
                    className="w-full h-[300px] lg:h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </TabsContent>

            {/* Middle School Content */}
            <TabsContent value="middle-school" className="focus-visible:ring-0">
              <div className="bg-white rounded-xl shadow-[0_30px_80px_rgba(59,37,101,0.06)] p-6 lg:p-14 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center border border-gray-50">
                <div className="space-y-6 text-center lg:text-left order-1 lg:order-2">
                  <div className="inline-block px-4 py-1.5 bg-[#FFEFEF] rounded-full">
                    <p className={`${poppins.className} text-[#DB2F2F] text-[10px] lg:text-xs font-bold uppercase tracking-widest`}>
                      Grades 6-8
                    </p>
                  </div>
                  <h3 className={`${poppins.className} text-[#3B2565] text-3xl lg:text-5xl font-extrabold`}>Middle School</h3>
                  <p className="text-gray-500 text-sm lg:text-base leading-relaxed lg:leading-loose font-medium px-2 lg:px-0">
                    In Middle School, we empower students to explore and excel
                    academically while nurturing their personal growth. Our
                    curriculum is designed to deepen critical thinking.
                  </p>
                  <div className="flex flex-wrap justify-center lg:justify-start gap-3 lg:gap-4 pt-4">
                    <div className="px-4 lg:px-5 py-2 lg:py-2.5 bg-gray-50 rounded-full flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-red-400"></div>
                      <span className="text-[#3B2565] text-[10px] lg:text-xs font-bold uppercase tracking-wider">Critical Thinking</span>
                    </div>
                    <div className="px-4 lg:px-5 py-2 lg:py-2.5 bg-gray-50 rounded-full flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                      <span className="text-[#3B2565] text-[10px] lg:text-xs font-bold uppercase tracking-wider">Guidance</span>
                    </div>
                  </div>
                </div>
                <div className="relative overflow-hidden rounded-xl shadow-xl order-2 lg:order-1">
                  <Image
                    src={"/assets/image/middle almora.jpg"}
                    alt="Middle School"
                    width={600}
                    height={600}
                    className="w-full h-[300px] lg:h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </TabsContent>

            {/* High School Content */}
            <TabsContent value="high-school" className="focus-visible:ring-0">
              <div className="bg-white rounded-xl shadow-[0_30px_80px_rgba(59,37,101,0.06)] p-6 lg:p-14 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center border border-gray-50">
                <div className="space-y-6 text-center lg:text-left order-1 lg:order-2">
                  <div className="inline-block px-4 py-1.5 bg-[#FFEFEF] rounded-full">
                    <p className={`${poppins.className} text-[#DB2F2F] text-[10px] lg:text-xs font-bold uppercase tracking-widest`}>
                      Senior Secondary
                    </p>
                  </div>
                  <h3 className={`${poppins.className} text-[#3B2565] text-3xl lg:text-5xl font-extrabold`}>High School</h3>
                  <p className="text-gray-500 text-sm lg:text-base leading-relaxed lg:leading-loose font-medium px-2 lg:px-0">
                    At Beersheba School&apos;s High School, we focus on academic
                    excellence and preparing students for future success through
                    advanced coursework.
                  </p>
                  <div className="flex flex-wrap justify-center lg:justify-start gap-3 lg:gap-4 pt-4">
                    <div className="px-4 lg:px-5 py-2 lg:py-2.5 bg-gray-50 rounded-full flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-red-400"></div>
                      <span className="text-[#3B2565] text-[10px] lg:text-xs font-bold uppercase tracking-wider">Excellence</span>
                    </div>
                    <div className="px-4 lg:px-5 py-2 lg:py-2.5 bg-gray-50 rounded-full flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                      <span className="text-[#3B2565] text-[10px] lg:text-xs font-bold uppercase tracking-wider">Prep Course</span>
                    </div>
                  </div>
                </div>
                <div className="relative overflow-hidden rounded-xl shadow-xl order-2 lg:order-1">
                  <Image
                    src={"/assets/image/high alm.jpg"}
                    alt="High School"
                    width={600}
                    height={600}
                    className="w-full h-[300px] lg:h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </TabsContent>

            {/* Examination Content */}
            <TabsContent value="examination" className="focus-visible:ring-0">
              <div className="bg-white rounded-xl shadow-[0_30px_80px_rgba(59,37,101,0.06)] p-6 lg:p-14 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center border border-gray-50">
                <div className="space-y-6 text-center lg:text-left order-1 lg:order-2">
                  <div className="inline-block px-4 py-1.5 bg-[#FFEFEF] rounded-full">
                    <p className={`${poppins.className} text-[#DB2F2F] text-[10px] lg:text-xs font-bold uppercase tracking-widest`}>
                      Assessments
                    </p>
                  </div>
                  <h3 className={`${poppins.className} text-[#3B2565] text-3xl lg:text-5xl font-extrabold`}>Examination</h3>
                  <p className="text-gray-500 text-sm lg:text-base leading-relaxed lg:leading-loose font-medium px-2 lg:px-0">
                    Examinations at Beersheba School are conducted with a
                    commitment to fairness, transparency, and academic integrity.
                  </p>
                  <div className="flex flex-wrap justify-center lg:justify-start gap-3 lg:gap-4 pt-4">
                    <div className="px-4 lg:px-5 py-2 lg:py-2.5 bg-gray-50 rounded-full flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-red-400"></div>
                      <span className="text-[#3B2565] text-[10px] lg:text-xs font-bold uppercase tracking-wider">Integrity</span>
                    </div>
                    <div className="px-4 lg:px-5 py-2 lg:py-2.5 bg-gray-50 rounded-full flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                      <span className="text-[#3B2565] text-[10px] lg:text-xs font-bold uppercase tracking-wider">Fairness</span>
                    </div>
                  </div>
                </div>
                <div className="relative overflow-hidden rounded-xl shadow-xl order-2 lg:order-1">
                  <Image
                    src={"/assets/image/examination alm.jpg"}
                    alt="Examination"
                    width={600}
                    height={600}
                    className="w-full h-[300px] lg:h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </section>
  );
};


export default Academics;
