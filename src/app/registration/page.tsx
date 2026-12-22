import type { Metadata } from "next";
import RegisterationForm from "@/components/registeration/registeration-form";
import React from "react";

export const metadata: Metadata = {
  title: "Admissions Open 2027-28 | Beersheba School Almora",
  description:
    "Apply online for 2027-28 admissions at Beersheba School Almora (Nursery–Class 11). Check age criteria, fee structure, required documents & campus tour.",
  keywords: [
    "Beersheba admission",
    "admission open 2027",
    "online registration school Almora",
    "school registration 2027-28",
    "nursery admission Almora",
    "class 11 admission Almora",
    "school fee structure Almora",
    "documents required for school admission",
    "CBSE school admission Uttarakhand",
  ],
  alternates: { canonical: "/registration" },
};

const page = () => {
  return (
    <div className="py-10">
      <RegisterationForm />
    </div>
  );
};

export default page;
