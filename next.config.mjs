/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "",
        pathname: "/cms-api/storage/app/public/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "",
        pathname: "/cms/storage/app/public/**",
      },
      {
        protocol: "http",
        hostname: "192.168.26.15",
        port: "",
        pathname: "/cms-api/storage/app/public/**",
      },
      {
        protocol: "http",
        hostname: "192.168.26.15",
        port: "",
        pathname: "/cms/storage/app/public/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/slot",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
