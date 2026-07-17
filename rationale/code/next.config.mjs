/** @type {import('next').NextConfig} */
const nextConfig = {
  sassOptions: {
    // Bootstrap 5 still uses legacy @import syntax.
    // Suppress the Dart Sass deprecation warnings so they don't
    // cause webpack cache corruption in dev mode.
    silenceDeprecations: ["legacy-js-api", "import"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dev-api.thefinebox.com",
      },
      {
        protocol: "https",
        hostname: "thefinebox.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "**",
      }
    ],
  },
};

export default nextConfig;
