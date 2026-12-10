import type { Metadata } from "next";
import About from "@/components/about/about";
import OurDesc from "@/components/about/our-desc";
import AdmissionEnquiry from "@/components/admission-enquiry";
import Banner from "@/components/banner";
import Branches from "@/components/branches";

export const metadata: Metadata = {
  title: "About Beersheba School Almora | Legacy Since 1994",
  description:
    "Founded in 1994 by Shri N.N.D. Bhatt, Beersheba School Almora (CBSE #3530131) celebrates 30+ years of holistic education, 5000+ alumni, and Kumaon awards.",
  keywords: [
    "about Beersheba School",
    "Beersheba School history",
    "Shri N.N.D. Bhatt Almora",
    "CBSE affiliation number 3530131",
    "school established 1994 Almora",
    "30 years of excellence school",
    "5000 alumni school Almora",
    "Beersheba Educational and Social Welfare Society",
    "Hindustan Achievers Award school",
    "Amar Ujala Uday Smriti Award",
  ],
  alternates: { canonical: "/about" },
};
import AccountDetails from "@/components/academics/account-details";


export default function Home() {
  return (
    <main className="">
      <Banner
        source="/assets/image/about.jpg"
        title="About School"
        description="Beersheba - Almora"
      />
      <About />
      <OurDesc />
      <AccountDetails />

      <Branches />
      <AdmissionEnquiry />
    </main>
  );
}
