/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Bootstrap 5.3 masih memakai sintaks Sass lama; peringatannya disembunyikan
  sassOptions: {
    quietDeps: true,
    silenceDeprecations: ["import", "global-builtin", "color-functions", "if-function", "legacy-js-api"],
  },
};

export default nextConfig;
