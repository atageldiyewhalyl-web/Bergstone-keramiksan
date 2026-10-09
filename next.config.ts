import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }];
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
