import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "News, Events & Notices | Beersheba School Almora",
  description:
    "Latest news, PTM dates, 2026–27 school calendar, holiday list, board result updates, Kumaon Mahotsav wins & awards at Beersheba School Almora.",
  keywords: [
    "Beersheba news",
    "Beersheba events",
    "school news Almora",
    "school calendar 2027",
    "PTM dates school",
    "Kumaon Mahotsav 2024",
    "Hindustan Achievers Award",
    "Amar Ujala Uday Smriti Award",
  ],
  alternates: { canonical: "/news-event" },
};

export default function NewsEventLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
