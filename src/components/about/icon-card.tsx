import { Award, BookOpen, Monitor, Users } from "lucide-react";
import React from "react";

const stats = [
  {
    value: "5,000+",
    label: "Alumni",
    icon: Users,
    featured: false,
  },
  {
    value: "32+",
    label: "Years of Excellence",
    icon: Award,
    featured: true,
  },
  {
    value: "3,000+",
    label: "Library Books",
    icon: BookOpen,
    featured: false,
  },
  {
    value: "70+",
    label: "Computers",
    icon: Monitor,
    featured: false,
  },
];

const IconCard = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 my-10">
      {stats.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className={`rounded-xl p-6 flex flex-col items-center justify-center text-center shadow-sm border transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
              item.featured
                ? "bg-[#3B2565] text-white border-[#3B2565]"
                : "bg-white text-[#3B2565] border-[#EBE4F9]"
            }`}
          >
            <div
              className={`p-3 rounded-lg mb-3 ${
                item.featured ? "bg-white/10" : "bg-[#F8F5FF]"
              }`}
            >
              <Icon
                className={`w-7 h-7 ${
                  item.featured ? "text-white" : "text-[#3B2565]"
                }`}
              />
            </div>
            <p className="text-2xl font-extrabold">{item.value}</p>
            <p
              className={`text-xs sm:text-sm font-medium mt-1 ${
                item.featured ? "text-white/80" : "text-gray-500"
              }`}
            >
              {item.label}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default IconCard;
