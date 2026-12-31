/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    // The Clients page is hidden until there are clients we can name.
    return [{ source: "/clients", destination: "/product", permanent: false }];
  },
};

export default nextConfig;
