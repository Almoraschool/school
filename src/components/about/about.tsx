import React from "react";
import { poppins } from "@/utils/font";
import Heading2 from "../heading2";
import Image from "next/image";

const About = () => {
  return (
    <section className="container mx-auto py-14 lg:py-20 px-4 sm:px-6 lg:px-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-2">
            <span
              className={`${poppins.className} inline-block text-sm font-bold uppercase tracking-widest text-[#EE4D4D]`}
            >
              About Us
            </span>
            <Heading2 title="Beersheba Senior Secondary School, Almora" />
          </div>

          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            Established in the heart of Almora on July 4, 1993, Beersheba Senior
            Secondary School began its journey under the visionary leadership of
            the late Shri and Smt. N. N. D. Bhatt with just 60 students. Their
            dedication and inspiration have been pivotal in shaping the
            school&apos;s growth and commitment to educational excellence.
          </p>

          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            Today, Beersheba stands as a premier co-educational, English-medium
            institution affiliated with CBSE, renowned for its nurturing
            environment, dedicated faculty, a library of over 3,000 books, and
            modern computer and science facilities. Over three decades, we have
            remained committed to preparing confident, compassionate, and
            capable learners for a successful future.
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-md border border-[#EBE4F9]">
            <Image
              src={"/assets/image/about 1.jpg"}
              alt="Beersheba School Campus"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-md border border-[#EBE4F9] mt-6">
            <Image
              src={"/assets/image/about 2.jpg"}
              alt="Students at Beersheba School"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
