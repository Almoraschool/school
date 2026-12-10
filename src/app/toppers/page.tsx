import type { Metadata } from "next";
import Topper from "@/components/toppers/topper";
import React from "react";

export const metadata: Metadata = {
  title: "CBSE Board Toppers & Results | Beersheba Almora",
  description:
    "Celebrate Beersheba Almora's 100% CBSE Class 10 & 12 board toppers, merit holders, and Science, Commerce & Humanities achievers across Kumaon & Uttarakhand.",
  keywords: [
    "Beersheba toppers",
    "CBSE toppers Almora",
    "class 10 toppers Almora",
    "class 12 toppers Almora",
    "board exam toppers Uttarakhand",
    "100 percent result school Almora",
    "Beersheba board result",
    "best CBSE results in Kumaon",
  ],
  alternates: { canonical: "/toppers" },
};

const page = () => {
  return (
    <>
      <Topper />
    </>
  );
};

export default page;
