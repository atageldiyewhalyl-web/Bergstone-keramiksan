import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    // The catalogue PDFs stay on keramiksan.de. Served through our own origin, so the download
    // attribute on /kataloge saves them instead of opening them (lib/site.ts, CATALOGS).
    return [{ source: "/downloads/:path*", destination: "https://keramiksan.de/wp-content/uploads/:path*" }];
  },
  async redirects() {
    // Keep links to the static draft's pages working
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/verlegung-montage", destination: "/arbeitsplatten-montage", permanent: true },
      { source: "/verlegung-montage.html", destination: "/arbeitsplatten-montage", permanent: true },
      { source: "/reparaturen", destination: "/kontakt", permanent: true },
      { source: "/reparaturen.html", destination: "/kontakt", permanent: true },
      {
        source: "/:page(fliesen|beratung|planung-aufmass|arbeitsplatten-montage).html",
        destination: "/:page",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
