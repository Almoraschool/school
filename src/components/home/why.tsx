import React from "react";
import Image from "next/image";
import { poppins } from "@/utils/font";

const Why = () => {
  const cards = [
    {
      title: "Experienced Faculty",
      description: "Dedicated, well-qualified teachers who mentor every student with personal attention and care.",
      icon: "/assets/image/teacher-pointing-at-blackboard-svgrepo-com 1.png",
      bg: "bg-[#EBE4F9]",
      textColor: "text-[#3B2565]",
      iconBg: "bg-white/60"
    },
    {
      title: "Our Achievers",
      description: "Students who consistently excel in CBSE board examinations, academics, and co-curricular milestones.",
      icon: "/assets/image/success-svgrepo-com (1) 1.png",
      bg: "bg-white",
      textColor: "text-[#3B2565]",
      iconBg: "bg-gray-100",
      border: "border border-gray-100"
    },
    {
      title: "Safe Campus",
      description: "A secure, disciplined, and supportive campus environment designed for student well-being.",
      icon: "/assets/image/monitoring-svgrepo-com 1.png",
      bg: "bg-[#EBE4F9]",
      textColor: "text-[#3B2565]",
      iconBg: "bg-white/60"
    },
    {
      title: "Modern Education",
      description: "Interactive classrooms, well-equipped science and computer labs, and activity-based learning.",
      icon: "/assets/image/computer-tv-svgrepo-com 1.png",
      bg: "bg-[#3B2565]",
      textColor: "text-white",
      iconBg: "bg-white/10"
    },
    {
      title: "Academic Excellence",
      description: "A structured CBSE curriculum that builds strong conceptual foundations and critical thinking.",
      icon: "/assets/image/student-reading-svgrepo-com 1.png",
      bg: "bg-white",
      textColor: "text-[#3B2565]",
      iconBg: "bg-gray-100",
      border: "border border-gray-100"
    },
    {
      title: "Sports & Co-Curriculars",
      description: "Encouraging physical fitness, teamwork, and sportsmanship through regular games and activities.",
      icon: "/assets/image/=s.png",
      bg: "bg-[#3B2565]",
      textColor: "text-white",
      iconBg: "bg-white/10"
    }
  ];

  return (
    <section className="container mx-auto py-24 px-6 lg:px-20 overflow-visible">
      <div className="text-center space-y-4 mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <h2 className={`${poppins.className} text-[#3B2565] text-4xl lg:text-5xl font-extrabold`}>
          Why Beersheba School
        </h2>
        <div className="w-12 h-1 bg-[#EE4D4D] mx-auto rounded-full"></div>
        <p className="text-gray-500 text-sm lg:text-base max-w-2xl mx-auto font-medium leading-relaxed">
          Discover what makes us the preferred choice for excellence in education and holistic growth.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div 
            key={index}
            className={`${card.bg} ${card.border || ""} p-8 lg:p-10 rounded-xl flex flex-col justify-between shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group`}
          >
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <h3 className={`${poppins.className} ${card.textColor} text-xl lg:text-2xl font-bold leading-tight group-hover:underline underline-offset-8 decoration-[#EE4D4D] transition-all`}>
                  {card.title}
                </h3>
                <div className={`${card.iconBg} p-3 rounded-lg backdrop-blur-sm group-hover:scale-110 transition-transform duration-500`}>
                  <Image
                    src={card.icon}
                    alt={card.title}
                    width={32}
                    height={32}
                    className={card.textColor === "text-white" ? "invert brightness-0" : ""}
                  />
                </div>
              </div>
              <p className={`${card.textColor === "text-white" ? "text-white/80" : "text-gray-500"} text-sm lg:text-base font-medium leading-relaxed`}>
                {card.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Why;

