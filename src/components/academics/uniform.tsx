import React from "react";
import Heading3 from "../heading3";
import Image from "next/image";

const Uniform = () => {
  return (
    <section className="container p-5 lg:p-10">
      <Heading3 title="School Uniform" />
      <div className="lg:p-10">
        <p className="text-gray-600">
          Students must attend school in neat, proper school uniform on all
          working days and school occasions, strictly following the
          specifications below.
        </p>

        <div className="overflow-x-auto lg:max-w-5xl mx-auto my-8 rounded-xl border border-[#EBE4F9] shadow-sm">
          <table className="w-full text-[#3B2565] border-collapse min-w-[750px] text-sm sm:text-base">
            <thead>
              <tr className="bg-[#3B2565] text-white">
                <th className="py-3.5 px-5 w-44"></th>
                <th className="py-3.5 px-5 text-left font-semibold">
                  Summer Uniform
                </th>
                <th className="py-3.5 px-5 text-left font-semibold">
                  Winter Uniform
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-[#EBE4F9] bg-white">
                <td className="py-5 px-5">
                  <div className="flex justify-center items-center rounded-xl p-4 bg-[#F8F5FF] border border-[#EBE4F9]">
                    <Image
                      src={"/assets/image/man (1).svg"}
                      alt="Boys Uniform"
                      width={110}
                      height={110}
                    />
                  </div>
                </td>
                <td className="py-5 px-5 text-gray-700 leading-relaxed">
                  <strong>Play Group to Class XII:</strong> White short-sleeved
                  shirt, blue-black trousers (or shorts for boys below 5&apos;
                  height up to Class VIII), school tie and belt, plain black
                  shoes with blue-black socks (with school-colour stripes), and
                  blue dastar for Sikh boys.
                </td>
                <td className="py-5 px-5 text-gray-700 leading-relaxed">
                  <strong>Play Group to Class XII:</strong> White full-sleeved
                  shirt, blue-black woollen trousers, school tie and belt,
                  blue-black V-neck sweater/cardigan and navy/blue-black blazer
                  with school crest, plain black shoes with woollen blue-black
                  socks, and blue dastar for Sikh boys.
                </td>
              </tr>
              <tr className="border-t border-[#EBE4F9] bg-[#FDFBFF]">
                <td className="py-5 px-5">
                  <div className="flex justify-center items-center rounded-xl p-4 bg-[#F8F5FF] border border-[#EBE4F9]">
                    <Image
                      src={"/assets/image/man (2).svg"}
                      alt="Girls Uniform"
                      width={110}
                      height={110}
                    />
                  </div>
                </td>
                <td className="py-5 px-5 text-gray-700 leading-relaxed">
                  <strong>Play Group to Class X:</strong> White short-sleeved
                  shirt, blue-black divided skirt, school tie and belt, plain
                  black shoes, blue-black socks, and blue ribbon/1-inch-wide
                  hair band.
                  <br />
                  <strong>Classes XI &amp; XII:</strong> Light blue striped
                  kurta with blue-black salwar and dupatta.
                </td>
                <td className="py-5 px-5 text-gray-700 leading-relaxed">
                  <strong>Play Group to Class X:</strong> White full-sleeved
                  shirt, blue-black woollen divided skirt, school tie and belt,
                  blue-black sweater/cardigan and blazer with school crest,
                  blue-black woollen stockings, plain black shoes, and blue
                  ribbon/hair band.
                  <br />
                  <strong>Classes XI &amp; XII:</strong> Light blue striped
                  full-sleeved kurta, blue-black salwar, and woollen cardigan/blazer
                  with school crest.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Uniform;
