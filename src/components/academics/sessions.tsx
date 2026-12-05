import React from "react";
import Heading3 from "../heading3";
import { BookOpen, Lightbulb, Palette, Users } from "lucide-react";

const classSections = [
  {
    code: "(A)",
    stage: "Pre-Primary (Play Group, Nursery, LKG & UKG)",
    subjects:
      "Phonics & Early Literacy, Number Work, Environmental Awareness, Storytelling, Rhymes, Art & Craft, Free Play, Music & Movement, and Motor-Skill Activities.",
  },
  {
    code: "(B)",
    stage: "Primary (Classes I to V)",
    subjects:
      "English, Hindi, Mathematics, Environmental Studies / General Science, Social Studies, Sanskrit (Class V), General Knowledge, Moral Science, Music, Painting & Computer.",
  },
  {
    code: "(C)",
    stage: "Middle (Classes VI, VII & VIII)",
    subjects:
      "English, Hindi, Mathematics, General Science, Social Studies, Sanskrit, General Knowledge, Moral Science, Music, Painting & Computer.",
  },
  {
    code: "(D)",
    stage: "Secondary (Classes IX & X)",
    subjects:
      "English, Hindi, Mathematics, Science, Social Science, Work Experience, Physical & Health Education, Art, and Computer Applications.",
  },
  {
    code: "(E)",
    stage: "Senior Secondary (Classes XI & XII): Science Stream",
    subjects:
      "English (Core), Hindi, Physics, Chemistry, Mathematics, Biology, Computer Science, Physical Education, and Yoga.",
  },
  {
    code: "(F)",
    stage: "Senior Secondary (Classes XI & XII): Commerce Stream",
    subjects:
      "English (Core), Hindi, Business Studies, Accountancy, Economics, Mathematics, Physical Education, Informatics Practices, and Yoga.",
  },
  {
    code: "(G)",
    stage: "Senior Secondary (Classes XI & XII): Humanities Stream",
    subjects:
      "English (Core), Political Science, Geography, Sociology, Economics, Physical Education, Hindi, History, Psychology, and Yoga.",
  },
];

const methodologies = [
  {
    title: "CBSE & NEP-Aligned Curriculum",
    description:
      "Structured, age-appropriate learning from the Foundational Stage (Play Group to Class II) through Senior Secondary, building strong conceptual clarity.",
    icon: BookOpen,
  },
  {
    title: "Activity-Based Learning",
    description:
      "Hands-on experiments, storytelling, role-play, and project work that encourage curiosity, creativity, and joyful classroom participation.",
    icon: Palette,
  },
  {
    title: "Interactive & Smart Classrooms",
    description:
      "Blend of traditional mentoring with audio-visual aids, science and computer laboratories, and practical demonstrations.",
    icon: Lightbulb,
  },
  {
    title: "Continuous Assessment & Mentoring",
    description:
      "Regular formative assessments, individual attention, and parent-teacher collaboration to support every student's academic and personal growth.",
    icon: Users,
  },
];

const Sessions = () => {
  return (
    <section className="container p-5 lg:p-10">
      <Heading3 title="Academic Session 2026-2027" />
      <div className="lg:p-10 space-y-10">
        <p className="text-gray-600 leading-relaxed">
          At{" "}
          <span className="text-[#3B2565] font-semibold">
            Beersheba Senior Secondary School, Almora
          </span>
          , we stand for respect towards every learner. Our aim is to impart
          quality education in a safe, nurturing environment that fosters
          academic and co-curricular excellence while empowering students with
          critical thinking, problem-solving, creativity, and teamwork.
        </p>

        {/* Teaching Methodologies & Curriculum */}
        <div>
          <h4 className="text-xl font-bold text-[#3B2565] mb-5">
            Curriculum & Teaching Methodologies
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {methodologies.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#FDFBFF] border border-[#EBE4F9] rounded-2xl p-5 flex gap-4 items-start shadow-sm"
                >
                  <div className="bg-[#EBE4F9] text-[#3B2565] p-3 rounded-xl shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#3B2565] text-base mb-1">
                      {item.title}
                    </h5>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Class-wise Academic Structure */}
        <div>
          <h4 className="text-xl font-bold text-[#3B2565] mb-4">
            Class-Wise Academic Structure
          </h4>
          <div className="overflow-x-auto lg:max-w-5xl mx-auto rounded-xl border border-[#EBE4F9] shadow-sm">
            <table className="w-full text-[#3B2565] border-collapse min-w-[750px] text-sm sm:text-base">
              <thead>
                <tr className="bg-[#3B2565] text-white">
                  <th className="py-3.5 px-5 text-left font-semibold">
                    Section
                  </th>
                  <th className="py-3.5 px-5 text-left font-semibold">
                    Classes
                  </th>
                  <th className="py-3.5 px-5 text-left font-semibold">
                    Curriculum &amp; Subjects
                  </th>
                </tr>
              </thead>
              <tbody>
                {classSections.map((row, idx) => (
                  <tr
                    key={row.code}
                    className={`border-t border-[#EBE4F9] ${
                      idx % 2 === 1 ? "bg-[#FDFBFF]" : "bg-white"
                    }`}
                  >
                    <td className="py-4 px-5 font-bold text-[#EE4D4D]">
                      {row.code}
                    </td>
                    <td className="py-4 px-5 font-semibold">{row.stage}</td>
                    <td className="py-4 px-5 text-gray-700 leading-relaxed">
                      {row.subjects}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sessions;
