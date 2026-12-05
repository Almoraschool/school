import { poppins } from "@/utils/font";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#FDFBFF] border-t border-[#EBE4F9]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href={"/"} className="inline-block">
              <Image
                src="/assets/image/logo.jpg"
                alt="Beersheba Senior Secondary School, Almora"
                width={260}
                height={90}
                className="w-56 sm:w-64 h-auto object-contain"
              />
            </Link>
            <p className="text-sm text-gray-600 leading-relaxed max-w-sm">
              Empowering students since 1994 with academic excellence,
              values-driven mentoring, and holistic development in Almora,
              Uttarakhand.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <Link
                href={
                  "https://www.instagram.com/beershebaschoolalmora?igsh=MWdwd2d3bGt0ZGs3MQ=="
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#EBE4F9] text-[#3B2565] hover:bg-[#3B2565] hover:text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </Link>
              <Link
                href={
                  "https://www.facebook.com/profile.php?id=100085427985837&mibextid=ZbWKwL"
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-[#EBE4F9] text-[#3B2565] hover:bg-[#3B2565] hover:text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </Link>
              <Link
                href={
                  "https://youtube.com/@beershebaschoolalmora?si=ZbE2mDktj7t4oJNh"
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-[#EBE4F9] text-[#3B2565] hover:bg-[#EE4D4D] hover:text-white flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-2 space-y-4">
            <p
              className={`${poppins.className} text-base font-bold text-[#3B2565] uppercase tracking-wider`}
            >
              Links
            </p>
            <ul className="flex flex-col gap-2.5 text-sm font-medium text-gray-600">
              <li>
                <Link href={"/"} className="hover:text-[#EE4D4D] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href={"/about"} className="hover:text-[#EE4D4D] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href={"/academics"} className="hover:text-[#EE4D4D] transition-colors">
                  Academics
                </Link>
              </li>
              <li>
                <Link href={"/facility"} className="hover:text-[#EE4D4D] transition-colors">
                  Facilities
                </Link>
              </li>
              <li>
                <Link href={"/toppers"} className="hover:text-[#EE4D4D] transition-colors">
                  Toppers
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <p
              className={`${poppins.className} text-base font-bold text-[#3B2565] uppercase tracking-wider`}
            >
              Quick Links
            </p>
            <ul className="flex flex-col gap-2.5 text-sm font-medium text-gray-600">
              <li>
                <Link href={"/registeration"} className="hover:text-[#EE4D4D] transition-colors">
                  Admissions
                </Link>
              </li>
              <li>
                <Link href={"/image-gallery"} className="hover:text-[#EE4D4D] transition-colors">
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link href={"/news-event"} className="hover:text-[#EE4D4D] transition-colors">
                  News &amp; Events
                </Link>
              </li>
              <li>
                <Link href={"/message"} className="hover:text-[#EE4D4D] transition-colors">
                  Messages
                </Link>
              </li>
              <li>
                <Link href={"/disclosure"} className="hover:text-[#EE4D4D] transition-colors">
                  Disclosure
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="lg:col-span-4 space-y-4">
            <p
              className={`${poppins.className} text-base font-bold text-[#3B2565] uppercase tracking-wider`}
            >
              Contact Us
            </p>
            <ul className="flex flex-col gap-3.5 text-sm text-gray-600">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#EE4D4D] shrink-0 mt-1" />
                <span>
                  Beersheba Senior Secondary School, Bhawani Datt Parisar, Hira
                  Dungri N.T.D., Almora, Uttarakhand.
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#EE4D4D] shrink-0" />
                <span>05962-358832, +91-8273953906</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#EE4D4D] shrink-0" />
                <a
                  href="mailto:beersheba_s@rediffmail.com"
                  className="hover:text-[#3B2565] transition-colors"
                >
                  beersheba_s@rediffmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
