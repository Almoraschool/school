import type { Metadata } from "next";
import Sessions from "@/components/academics/sessions";
import TransferCertificate from "@/components/academics/transfer-certificate";
import Uniform from "@/components/academics/uniform";
import Banner from "@/components/banner";
import React from "react";

export const metadata: Metadata = {
  title: "Academics & CBSE Curriculum | Beersheba School Almora",
  description:
    "Explore CBSE academics at Beersheba Almora from Nursery to Class 12—Science, Commerce & Humanities, AI & coding, yoga, smart classes, and board prep.",
  keywords: [
    "Beersheba academics",
    "CBSE curriculum Almora",
    "nursery school Almora",
    "class 11 and 12 CBSE Almora",
    "science stream Almora",
    "commerce stream Almora",
    "humanities stream Almora",
    "AI classes for school students",
    "coding classes for school students",
    "smart class teaching",
  ],
  alternates: { canonical: "/academics" },
};

const page = () => {
  return (
    <>
      <Banner
        title="Academics"
        description="Beersheba - Almora"
        source="/assets/image/banner.jpg"
      />
      <Sessions />
      <Uniform />
      {/* <TransferCertificate /> */}
    </>
  );
};

export default page;
