import Image from "next/image";
import React from "react";
import { Button } from "./ui/button";
import Link from "next/link";
import { poppins } from "@/utils/font";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";

const AdmissionEnquiry = () => {
  return (
    <section className="relative py-20 lg:py-24 overflow-hidden">
      <Image
        src={"/assets/image/you deserve .jpg"}
        alt="Students at Beersheba School Almora"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#241344]/90 via-[#3B2565]/80 to-[#241344]/90" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-10 text-center text-white space-y-6 max-w-3xl">
        <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-widest">
          Admissions Open • Session 2026-2027
        </span>

        <h2
          className={`${poppins.className} text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight`}
        >
          Your Kids Deserve the Best Education
        </h2>

        <p className="text-white/85 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-medium">
          Give your child a strong academic foundation, values-driven mentoring,
          and holistic growth at Beersheba Senior Secondary School, Almora.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2">
          <Link href={"/registration"} className="w-full sm:w-auto">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-[#EE4D4D] hover:bg-[#d63b3b] text-white rounded-full px-8 py-6 text-sm font-semibold shadow-lg shadow-[#EE4D4D]/30 hover:scale-105 transition-all duration-300 gap-2"
            >
              <span>Admission Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>

          <a
            href="https://wa.me/918273953906?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20admissions%20at%20Beersheba%20School%2C%20Almora."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe5b] text-white font-semibold px-8 py-3.5 rounded-full text-sm shadow-lg hover:scale-105 transition-all duration-300"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Enquiry</span>
          </a>
          <a
            href="tel:+918273953906"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-white/15 hover:bg-white/25 border border-white/30 text-white font-semibold px-7 py-3.5 rounded-full text-sm shadow-lg hover:scale-105 transition-all duration-300"
          >
            <Phone className="w-4 h-4" />
            <span>Call Admissions</span>
          </a>
        </div>

        <p className="text-white/75 text-xs pt-1">
          Office Hours: Mon – Sat, 8:30 AM – 2:30 PM • Admissions team responds within 1 working day.
        </p>
      </div>
    </section>
  );
};

export default AdmissionEnquiry;
