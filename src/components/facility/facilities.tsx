import Image from "next/image";
import React from "react";
import Heading2 from "../heading2";

const facilitiesData = [
  {
    title: "Library",
    description:
      "Our school library houses over 3,000 books covering academics, literature, reference materials, and competitive exam guides, along with daily newspapers and periodicals. It provides a quiet, welcoming reading space that encourages regular reading habits and independent study.",
    images: [
      "/assets/image/library.jpg",
      "/assets/image/library 2.jpg",
      "/assets/image/library 33.jpg",
    ],
  },
  {
    title: "Science Laboratories",
    description:
      "Beersheba Almora has dedicated, well-equipped Physics, Chemistry, and Biology laboratories designed as per CBSE norms. Students perform regular practical experiments under teacher supervision to connect classroom theory with hands-on scientific observation.",
    images: [
      "/assets/image/lab.jpg",
      "/assets/image/lab 1.jpg",
      "/assets/image/lab 3.jpg",
    ],
  },
  {
    title: "Computer Lab",
    description:
      "Our computer laboratory is equipped with over 70 computers and updated educational software to give students practical, hands-on training in computing, coding fundamentals, and digital literacy aligned with the CBSE curriculum.",
    images: [
      "/assets/image/computer lab.jpg",
      "/assets/image/computer 22.jpg",
      "/assets/image/computer lab 3.jpg",
    ],
  },
  {
    title: "School Bus Facility",
    description:
      "The school operates a reliable transport service covering major routes across Almora and nearby areas. Routes and stops are planned for student convenience and safety, with parents requested to ensure students arrive at their designated stop 5 minutes before the scheduled pickup time.",
    images: [
      "/assets/image/bus facility.jpg",
      "/assets/image/bus facility 1.jpg",
      "/assets/image/bus facility 2.jpg",
    ],
  },
  {
    title: "Music Room",
    description:
      "Our Music Room provides students with opportunities to learn vocal and instrumental music using keyboards, guitars, tabla, harmonium, and percussion instruments, preparing them for morning assemblies, cultural celebrations, and inter-school competitions.",
    images: [
      "/assets/image/music.jpg",
      "/assets/image/music 2.jpg",
      "/assets/image/music 3.jpg",
    ],
  },
  {
    title: "Art & Craft Room",
    description:
      "The Art & Craft Room offers a creative space where students explore drawing, painting, sketching, and craftwork. Guided by art teachers, students develop observation skills, creativity, and aesthetic expression.",
    images: [
      "/assets/image/art room.jpg",
      "/assets/image/art room 1.jpg",
      "/assets/image/art room 2.jpg",
    ],
  },
];

const Facilities = () => {
  return (
    <section className="py-12 px-5 lg:px-16 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#3B2565] relative inline-block">
            Our School Facilities
            <span className="block h-1 w-24 bg-[#DB2F2F] mx-auto mt-3"></span>
          </h1>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Explore the modern facilities we offer to enhance the learning
            experience of our students
          </p>
        </div>

        {facilitiesData.map((facility, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden mb-16 transition-transform hover:scale-[1.01]"
          >
            <div
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 ${
                index % 2 === 0 ? "" : "lg:flex-row-reverse"
              }`}
            >
              <div className={`${index % 2 === 0 ? "order-1" : "lg:order-2"}`}>
                <div className="relative h-[350px] overflow-hidden">
                  <Image
                    src={facility.images[0]}
                    alt={facility.title}
                    width={700}
                    height={400}
                    className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <div className="overflow-hidden rounded-md">
                    <Image
                      src={facility.images[1]}
                      alt={`${facility.title} view 2`}
                      width={300}
                      height={300}
                      className="w-full h-[180px] object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="overflow-hidden rounded-md">
                    <Image
                      src={facility.images[2]}
                      alt={`${facility.title} view 3`}
                      width={300}
                      height={300}
                      className="w-full h-[180px] object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
              <div
                className={`flex justify-center flex-col p-6 lg:p-8 ${
                  index % 2 === 0 ? "order-2" : "lg:order-1"
                }`}
              >
                <div className="border-l-4 border-[#DB2F2F] pl-4 mb-4">
                  <Heading2 title={facility.title} />
                </div>
                <p className="text-sm md:text-base leading-relaxed text-gray-600">
                  {facility.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Facilities;
