import AdmissionEnquiry from "@/components/admission-enquiry";
import Facilities from "@/components/facility/facilities";
import Video from "@/components/video";
import React from "react";

const page = () => {
  return (
    <>
      <Facilities />
      <AdmissionEnquiry />
    </>
  );
};

export default page;
