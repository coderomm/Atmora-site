import type { NextConfig } from "next";
import { release } from "./lib/site";

const config: NextConfig = {
  poweredByHeader: false,
  // On sale once there is a release to download. Until then the buttons say "Coming soon".
  env: { ON_SALE: release() ? "yes" : "" },
  async redirects() {
    const latest = release();
    return [
      // The old static pages' addresses keep working.
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/terms.html", destination: "/terms", permanent: true },
      { source: "/privacy.html", destination: "/privacy", permanent: true },
      ...(latest ? [{ source: "/download", destination: `/downloads/${latest.file}`, permanent: false }] : []),
    ];
  },
};
export default config;
