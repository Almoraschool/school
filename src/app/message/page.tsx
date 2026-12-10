import type { Metadata } from "next";
import Banner from "@/components/banner";
import Branches from "@/components/branches";
import FounderMessage from "@/components/message/founder-message";
import Video from "@/components/video";
import { server_query_function } from "@/lib/graphql";

export const metadata: Metadata = {
  title: "Principal & Management Messages | Beersheba Almora",
  description:
    "Read inspiring messages from Beersheba Almora's Principal & Founder Manager. Discover our motto—You Learn We Educate, You Evolve We Adapt, You Grow We Build.",
  keywords: [
    "Beersheba messages",
    "principal message Beersheba",
    "founder manager message",
    "Beersheba principal",
    "You Learn We Educate",
    "You Evolve We Adapt",
    "You Grow We Build",
    "educational leadership Almora",
  ],
  alternates: { canonical: "/message" },
};
import React from "react";

const Page = async () => {
  const query = `
query MyQuery {
  messages {
    messages {
      whoseMessage
      quote
      authorName
      message {
        html
      }
      image {
        url
      }
    }
  }
}
`;

 interface MessageResponse {
    messages: [{
      messages: {
        whoseMessage: string;
        quote: string;
        authorName: string;
        message: {
          html: string;
        };
        image: {
          url: string;
        };
      }[];
    }];
  }

  const response = await server_query_function(query) as MessageResponse;


  return (
    <>
      <Banner
        title="Message"
        description="Beersheba - Almora"
        source="/assets/image/banner.jpg"
      />
      <FounderMessage messages={response.messages[0].messages} />
      <Branches />
      <Video source="/assets/image/Beersheba Senior Secondary School, Haldwani-(1080p) (1).mp4" />
    </>
  );
};

export default Page;
