import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    // The month of the build, which is when the site last changed.
    UPDATED: new Date().toLocaleDateString("en-GB", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }),
  },
  // Terminals get the page as plain text: curl -L e-f-p.com
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [
            {
              type: "header",
              key: "user-agent",
              value: "(?:curl|Wget|HTTPie|xh)/.*",
            },
          ],
          destination: "/plain",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
