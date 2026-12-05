// Fix for incorrect environment detection in some libraries
if (typeof global !== 'undefined' && (global as any).localStorage && !(global as any).localStorage.getItem) {
  try {
    delete (global as any).localStorage;
  } catch (e) {
    (global as any).localStorage = undefined;
  }
}

import type { Metadata } from "next";

import "./globals.css";
import Header from "@/components/header";
import { latto, poppins } from "@/utils/font";
import TopHeader from "@/components/top-header";
import Marque from "@/components/marque";
import Footer from "@/components/footer";
import Link from "next/link";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Beersheba Sr Sec School Almora - Leading Education Hub",
  description:
    "Beersheba Sr Sec School in Almora excels in providing quality education with modern facilities and a focus on holistic development. Secure your child's future with us!",
  keywords:
    "Beersheba Senior Secondary School Almora,Beersheba Senior Secondary School, Top Almora school, Best school Almora, Beersheba school homepage, Quality education Almora, Best school near me ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${latto.className} bg-white overflow-x-hidden`} suppressHydrationWarning>
        <TopHeader />
        <Header />
        <Marque />
        {children}
        <Footer />
        <div className="bg-[#3B2565] text-white/90 py-4 px-4 sm:px-6 lg:px-10">
          <div className={`${poppins.className} container mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm font-medium text-center sm:text-left`}>
            <p>
              &copy; {new Date().getFullYear()} Beersheba Senior Secondary School, Almora. All Rights Reserved.
            </p>
            <p className="text-white/75">
              Design &amp; Developed By{" "}
              <Link
                href={"https://preettech.com/"}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#FF7A7A] underline underline-offset-4 transition-colors"
              >
                Preet Tech
              </Link>
            </p>
          </div>
        </div>
      </body>
    </html>
  );
}
