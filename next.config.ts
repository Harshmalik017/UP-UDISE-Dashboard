import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: "/indicator-wise",
        destination: "/district-ranking",
        permanent: false,
      },
      {
        source: "/districts",
        destination: "/#districts",
        permanent: false,
      },
      {
        source: "/state-factsheet",
        destination: "/#state-factsheet",
        permanent: false,
      },
      {
        source: "/state-overview",
        destination: "/#state-factsheet",
        permanent: false,
      },
      {
        source: "/reports",
        destination: "/#state-factsheet",
        permanent: false,
      },
      {
        source: "/methodology",
        destination: "/",
        permanent: false,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
