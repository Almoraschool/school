"use client";

import { poppins } from "@/utils/font";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import Heading3 from "../heading3";
import { client_query_function } from "@/lib/graphql";
import { Award } from "lucide-react";

type TopperDetail = {
  id: string;
  name: string;
  percentage: string | number;
  subject?: string;
  topperImage?: {
    url: string;
  };
};

type TopperGroup = {
  id: string;
  class?: string;
  topperDetails: TopperDetail[];
};

const TOPPERS_QUERY = `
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

const TopperCard = ({
  student,
  badgeColor,
  classLabel,
}: {
  student: TopperDetail;
  badgeColor: string;
  classLabel: string;
}) => (
  <div className="group bg-white border border-[#EBE4F9] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
    <div
      className={`px-3 py-2 flex items-center justify-between ${badgeColor} text-white`}
    >
      <span className="text-[10px] font-bold uppercase tracking-wider truncate max-w-[65%]">
        {student.subject || "Overall"}
      </span>
      <span className="text-sm font-black">{student.percentage}%</span>
    </div>

    <div className="relative w-full aspect-square bg-[#F8F5FF] overflow-hidden">
      {student.topperImage?.url ? (
        <Image
          src={student.topperImage.url}
          alt={student.name || "Topper"}
          fill
          className="object-cover object-top scale-[1.2] origin-top group-hover:scale-[1.25] transition-transform duration-500"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-[#3B2565]/30">
          <Award className="w-16 h-16" />
        </div>
      )}
    </div>

    <div className="p-3 text-center bg-white mt-auto border-t border-[#EBE4F9]">
      <h4
        className={`${poppins.className} text-[#3B2565] font-bold text-sm leading-snug line-clamp-1`}
      >
        {student.name}
      </h4>
      <p className="text-[11px] font-semibold text-gray-500 mt-0.5 uppercase tracking-wider">
        {classLabel}
      </p>
    </div>
  </div>
);

const Topper = () => {
  const [classXToppers, setClassXToppers] = useState<TopperDetail[]>([]);
  const [classXiiToppers, setClassXiiToppers] = useState<TopperDetail[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchToppers() {
      try {
        const response = (await client_query_function(TOPPERS_QUERY)) as {
          homes?: Array<{
            toppers?: TopperGroup[];
          }>;
        };
        const groups = response?.homes?.[0]?.toppers || [];
        setClassXToppers(groups[0]?.topperDetails || []);
        setClassXiiToppers(groups[1]?.topperDetails || []);
      } finally {
        setLoading(false);
      }
    }
    fetchToppers();
  }, []);

  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-10 py-12 space-y-16">
      {/* Class X Toppers */}
      <div className="space-y-8">
        <Heading3 title="Class X Toppers" />
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-64 rounded-2xl bg-[#F8F5FF] animate-pulse"
              />
            ))}
          </div>
        ) : classXToppers.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {classXToppers.map((student) => (
              <TopperCard
                key={student.id}
                student={student}
                badgeColor="bg-[#3B2565]"
                classLabel="Class X"
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 text-sm">
            Class X topper details will be updated soon.
          </p>
        )}
      </div>

      {/* Class XII Toppers */}
      <div className="space-y-8">
        <Heading3 title="Class XII Toppers" />
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-64 rounded-2xl bg-[#F8F5FF] animate-pulse"
              />
            ))}
          </div>
        ) : classXiiToppers.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {classXiiToppers.map((student) => (
              <TopperCard
                key={student.id}
                student={student}
                badgeColor="bg-[#EE4D4D]"
                classLabel="Class XII"
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 text-sm">
            Class XII topper details will be updated soon.
          </p>
        )}
      </div>
    </section>
  );
};

export default Topper;
