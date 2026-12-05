"use client";
import React, { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import Link from "next/link";
import { client_query_function } from "@/lib/graphql";
import { poppins } from "@/utils/font";
import { ArrowRight, Award, Medal, Trophy } from "lucide-react";

const ToppersResult = () => {
  const [topper, setTopper] = useState<any>();
  const [otherTopper, setOtherTopper] = useState<any>();
  const [classXTopperHeading, setClassXTopperHeading] = useState<string>("");
  const [classXTopperDesc, setClassXTopperDesc] = useState<string>("");
  const [classXiiTopperHeading, setClassXiiTopperHeading] =
    useState<string>("");
  const [classXiiTopperDesc, setClassXiiTopperDesc] = useState<string>("");

  const query = `
  query MyQuery {
    homes {
      toppers {
        class
        id
        topperDetails {
          id
          name
          percentage
          subject
          topperImage {
            url
          }
        }
      }
    classXTopperHeading
    classXTopperDesc
    classXiiTopperHeading
    classXiiTopperDesc
    }
  }
  `;

  useEffect(() => {
    async function toppers() {
      const response = (await client_query_function(query)) as any;
      if (response && response.homes && response.homes[0]) {
        setTopper(response.homes[0].toppers?.[0]);
        setOtherTopper(response.homes[0].toppers?.[1]);
        setClassXTopperHeading(response.homes[0].classXTopperHeading || "");
        setClassXTopperDesc(response.homes[0].classXTopperDesc || "");
        setClassXiiTopperHeading(response.homes[0].classXiiTopperHeading || "");
        setClassXiiTopperDesc(response.homes[0].classXiiTopperDesc || "");
      }
    }
    toppers();
  }, [query]);

  const ResultCard = ({
    t,
    gradeColor,
    gradeLabel,
  }: {
    t: any;
    gradeColor: string;
    gradeLabel: string;
  }) => (
    <div className="relative group overflow-hidden rounded-xl bg-white shadow-lg h-[300px] lg:h-[340px] flex flex-col">
      {/* Top Header */}
      <div
        className={`px-4 py-3 flex justify-between items-center ${gradeColor} text-white shrink-0`}
      >
        <span className="text-[10px] font-bold uppercase tracking-widest opacity-85 truncate max-w-[60%]">
          {t?.subject || "Overall"}
        </span>
        <span className="text-lg font-black">{t?.percentage}%</span>
      </div>

      {/* Image */}
      <div className="relative flex-1 w-full bg-[#F8F5FF]">
        {t?.topperImage?.url ? (
          <Image
            src={t.topperImage.url}
            alt={t?.name || "Student Topper"}
            fill
            className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#3B2565]/30">
            <Award className="w-16 h-16" />
          </div>
        )}
        {/* Bottom Info */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3B2565] via-[#3B2565]/75 to-transparent p-5 pt-16">
          <p
            className={`${poppins.className} text-white text-lg font-bold leading-tight`}
          >
            {t?.name}
          </p>
          <p className="text-white/80 text-xs font-bold uppercase tracking-widest mt-1">
            {gradeLabel}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <section className="container mx-auto py-24 px-6 lg:px-20 overflow-visible">
      {/* Header Section */}
      <div className="text-center space-y-4 mb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <h2 className={`${poppins.className} text-[#3B2565] text-4xl lg:text-5xl font-extrabold`}>
          Our Outstanding Results
        </h2>
        <div className="w-12 h-1 bg-[#EE4D4D] mx-auto rounded-full"></div>
        <p className="text-gray-500 italic text-sm lg:text-base max-w-2xl mx-auto font-medium leading-relaxed">
          &quot;Excellence is not a destination, it&apos;s a continuous journey.&quot;
        </p>
      </div>

      {/* Grade X Block */}
      {topper?.topperDetails?.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center mb-24">
          <div className="lg:col-span-6 order-2 lg:order-1 relative px-10 lg:px-0">
            <Carousel className="w-full" opts={{ align: "start" }}>
              <CarouselContent className="-ml-4">
                {topper.topperDetails.map((t: any) => (
                  <CarouselItem className="pl-4 basis-full md:basis-1/2" key={t?.id}>
                    <ResultCard
                      t={t}
                      gradeColor="bg-[#3B2565]"
                      gradeLabel="Class X"
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="-left-4 lg:-left-12 h-12 w-12 border-none bg-white shadow-xl hover:bg-[#3B2565] hover:text-white transition-all" />
              <CarouselNext className="-right-4 lg:-right-12 h-12 w-12 border-none bg-white shadow-xl hover:bg-[#3B2565] hover:text-white transition-all" />
            </Carousel>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6 text-center lg:text-left">
            <div className="inline-block px-4 py-1.5 bg-[#FFEFEF] rounded-full">
              <p className={`${poppins.className} text-[#DB2F2F] text-[10px] lg:text-xs font-bold uppercase tracking-widest`}>
                Class X Achievements
            </p>
          </div>
          <h3 className={`${poppins.className} text-[#3B2565] text-3xl lg:text-4xl font-extrabold`}>
            {classXTopperHeading}
          </h3>
          <p className="text-gray-500 text-sm lg:text-base leading-relaxed lg:leading-loose font-medium">
            {classXTopperDesc}
          </p>
        </div>
      </div>
      )}

      {/* Grade XII Block */}
      {otherTopper?.topperDetails?.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center mb-24">
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-block px-4 py-1.5 bg-[#FFEFEF] rounded-full">
              <p className={`${poppins.className} text-[#DB2F2F] text-[10px] lg:text-xs font-bold uppercase tracking-widest`}>
                Class XII Achievements
              </p>
            </div>
            <h3 className={`${poppins.className} text-[#3B2565] text-3xl lg:text-4xl font-extrabold`}>
              {classXiiTopperHeading}
            </h3>
            <p className="text-gray-500 text-sm lg:text-base leading-relaxed lg:leading-loose font-medium">
              {classXiiTopperDesc}
            </p>
          </div>
          <div className="lg:col-span-6 relative px-10 lg:px-0">
            <Carousel className="w-full" opts={{ align: "start" }}>
              <CarouselContent className="-ml-4">
                {otherTopper.topperDetails.map((t: any) => (
                  <CarouselItem className="pl-4 basis-full md:basis-1/2" key={t?.id}>
                    <ResultCard
                      t={t}
                      gradeColor="bg-[#EE4D4D]"
                      gradeLabel="Class XII"
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="-left-4 lg:-left-12 h-12 w-12 border-none bg-white shadow-xl hover:bg-[#EE4D4D] hover:text-white transition-all" />
              <CarouselNext className="-right-4 lg:-right-12 h-12 w-12 border-none bg-white shadow-xl hover:bg-[#EE4D4D] hover:text-white transition-all" />
            </Carousel>
          </div>
        </div>
      )}

      {/* Dedicated Student Achievements & Notable Accomplishments */}
      <div className="bg-[#FDFBFF] border border-[#EBE4F9] rounded-xl p-8 lg:p-12 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
          <div className="space-y-2">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#EBE4F9] text-[#3B2565] text-xs font-bold uppercase tracking-wider">
              Student Achievements
            </span>
            <h3 className={`${poppins.className} text-2xl lg:text-3xl font-extrabold text-[#3B2565]`}>
              Notable Academic &amp; Co-Curricular Accomplishments
            </h3>
          </div>
          <Link
            href="/toppers"
            className="inline-flex items-center gap-2 bg-[#3B2565] hover:bg-[#2A1a49] text-white font-semibold px-6 py-3 rounded-full text-sm transition-all self-start lg:self-auto shrink-0"
          >
            <span>View All Toppers</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#EBE4F9] rounded-lg p-6 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#EBE4F9] text-[#3B2565] flex items-center justify-center">
              <Trophy className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-[#3B2565] text-lg">
              Consistent CBSE Board Excellence
            </h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              Our Class X and Class XII students consistently achieve strong
              board results with high distinctions across Science, Commerce, and
              Humanities streams.
            </p>
          </div>

          <div className="bg-white border border-[#EBE4F9] rounded-lg p-6 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#FFEFEF] text-[#EE4D4D] flex items-center justify-center">
              <Medal className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-[#3B2565] text-lg">
              Olympiads &amp; Academic Competitions
            </h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              Students actively participate and earn recognition in regional and
              national science, mathematics, debate, and quiz competitions.
            </p>
          </div>

          <div className="bg-white border border-[#EBE4F9] rounded-lg p-6 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#EBE4F9] text-[#3B2565] flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-[#3B2565] text-lg">
              Sports &amp; Cultural Honours
            </h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              Representing Beersheba Almora at inter-school and district-level
              athletics, team sports, music, and cultural festivals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ToppersResult;

