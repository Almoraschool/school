import { poppins } from "@/utils/font";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import React from "react";

const TopHeader = () => {
  return (
    <div
      className={`${poppins.className} bg-[#241344] text-white/90 py-2 px-4 sm:px-6 lg:px-10 text-xs font-medium border-b border-white/10`}
    >
      <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
        <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4 lg:gap-6">
          <a
            href="mailto:beersheba_s@rediffmail.com"
            className="inline-flex items-center gap-1.5 hover:text-[#FF7A7A] transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#EE4D4D]" />
            <span>beersheba_s@rediffmail.com</span>
          </a>
          <a
            href="tel:+918273953906"
            className="inline-flex items-center gap-1.5 hover:text-[#FF7A7A] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#EE4D4D]" />
            <span>05962-358832, +91-8273953906</span>
          </a>
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 text-white/80">
            <MapPin className="w-3.5 h-3.5 text-[#EE4D4D]" />
            <span>Almora, Uttarakhand</span>
          </span>
          <span className="text-white/25">|</span>
          <Link
            href="/registeration"
            className="inline-flex items-center gap-1 bg-[#EE4D4D] hover:bg-[#d63b3b] text-white px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider transition-colors"
          >
            <span>Online Registration</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
