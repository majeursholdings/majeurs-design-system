/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: true,
  outputFileTracingRoot: new URL("../../", import.meta.url).pathname,
  transpilePackages: ["@majeurs/majeurs", "@majeurs/mande", "@majeurs/internal", "@majeurs/tokens"],
};
