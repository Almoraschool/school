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
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.beershebaalmora.in"),
  title: {
    default: "Beersheba Sr. Sec. School Almora | Best CBSE School",
    template: "%s",
  },
  description:
    "Beersheba Senior Secondary School Almora (est. 1994) — top CBSE English medium co-ed school near Hira Dungri. Smart classes, AI, labs & 2027 admissions open.",
  keywords: [
    "Beersheba School Almora",
    "Beersheba Senior Secondary School",
    "best school in Almora",
    "CBSE school in Almora",
    "English medium school in Almora",
    "co-educational school Almora",
    "best CBSE school in Uttarakhand",
    "top schools in Kumaon",
    "school near Hira Dungri Almora",
    "Almora school admission 2027",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Beersheba Senior Secondary School, Almora",
    title: "Beersheba Sr. Sec. School Almora | Best CBSE School",
    description:
      "Beersheba Senior Secondary School Almora (est. 1994) — top CBSE English medium co-ed school near Hira Dungri. Smart classes, AI, labs & 2027 admissions open.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Beersheba Sr. Sec. School Almora | Best CBSE School",
    description:
      "Beersheba Senior Secondary School Almora (est. 1994) — top CBSE English medium co-ed school near Hira Dungri. Smart classes, AI, labs & 2027 admissions open.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const schoolJsonLd = {
  "@context": "https://schema.org",
  "@type": "School",
  name: "Beersheba Senior Secondary School, Almora",
  alternateName: ["Beersheba Sr Sec School Almora", "Beersheba School Almora"],
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.beershebaalmora.in",
  foundingDate: "1994",
  founder: {
    "@type": "Person",
    name: "Shri N.N.D. Bhatt",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near Hira Dungri",
    addressLocality: "Almora",
    addressRegion: "Uttarakhand",
    addressCountry: "IN",
  },
  areaServed: ["Almora", "Kumaon", "Uttarakhand"],
  identifier: {
    "@type": "PropertyValue",
    name: "CBSE Affiliation Number",
    value: "3530131",
  },
  parentOrganization: {
    "@type": "Organization",
    name: "Beersheba Educational and Social Welfare Society",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${latto.className} bg-white overflow-x-hidden`} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolJsonLd) }}
        />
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
