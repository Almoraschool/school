/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ap-south-1.graphassets.com",
      },
    ],
  },

  async redirects() {
    return [
      {
        source: "/school/Almora", // The path you want to redirect from
        destination: "/", // The path you want to redirect to
        permanent: true, // Set to true if the redirect is permanent (301), or false for a temporary redirect (302)
      },
      {
        source: "/registeration",
        destination: "/registration",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
