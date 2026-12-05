import Link from "next/link";
import React from "react";

const announcements = [
  "Admissions Open for Session 2026-2027 (Play Group to Class XII)",
  "Online Registration Open — Apply Now",
  "CBSE Affiliated • Est. 1994 • Beersheba Senior Secondary School, Almora",
];

const Marque = () => {
  return (
    <div className="bg-[#3B2565] text-white py-2 overflow-hidden border-b border-white/10 select-none">
      <style>{`
        @keyframes beersheba-marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .beersheba-marquee-track {
          display: flex;
          width: max-content;
          animation: beersheba-marquee 28s linear infinite;
        }
        .beersheba-marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="beersheba-marquee-track">
        {[0, 1].map((loopIndex) => (
          <div key={loopIndex} className="flex items-center shrink-0">
            {announcements.map((text, idx) => (
              <Link
                key={`${loopIndex}-${idx}`}
                href="/registeration"
                className="inline-flex items-center gap-3 px-6 text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap hover:text-[#FF7A7A] transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-[#EE4D4D] shrink-0" />
                <span>{text}</span>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marque;
