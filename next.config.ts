import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
