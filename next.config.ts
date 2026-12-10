import type { NextConfig } from "next";
import { EQUITY_REPORT_TOPICS } from "./src/lib/catalogue";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      ...EQUITY_REPORT_TOPICS.map((topic) => ({
        source: `/analytics/${topic}`,
        destination: `/equity-planning#${topic}`,
        permanent: false,
      })),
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
