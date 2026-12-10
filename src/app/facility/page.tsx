import type { Metadata } from "next";
import AdmissionEnquiry from "@/components/admission-enquiry";
import Facilities from "@/components/facility/facilities";
import Video from "@/components/video";
import React from "react";

export const metadata: Metadata = {
  title: "Campus & Facilities | Beersheba School Almora",
  description:
    "Tour Beersheba Almora's safe CCTV campus: smart classrooms, physics/chemistry/bio labs, 70-PC computer lab, 3000-book library, sports, yoga & school bus.",
  keywords: [
    "school facilities Almora",
    "Beersheba facilities",
    "smart classroom Almora",
    "computer lab with 70 computers",
    "library with 3000 books",
    "science laboratory school",
    "sports facilities Almora",
    "CCTV secured school",
    "school transport Almora",
    "yoga room school",
  ],
  alternates: { canonical: "/facility" },
};

const page = () => {
  return (
    <>
      <Facilities />
      <AdmissionEnquiry />
    </>
  );
};

export default page;
