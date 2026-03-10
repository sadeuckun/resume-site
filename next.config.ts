import type { NextConfig } from "next";
import { securityHeaders } from "./src/lib/security-headers";

const isStaticExport = process.env.NEXT_OUTPUT === "export";

const nextConfig: NextConfig = {
  output: isStaticExport ? "export" : "standalone",
  headers: isStaticExport ? undefined : securityHeaders,
  images: {
    ...(isStaticExport && { unoptimized: true }),
  },
};

export default nextConfig;
