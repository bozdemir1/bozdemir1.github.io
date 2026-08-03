/** @type {import('next').NextConfig} */
const nextConfig = {
  // Docker ile deploy için gerekli: tüm bağımlılıklar .next/standalone içine toplanır
  // ve sadece node server.js çalıştırılarak küçük bir image ile serve edilir.
  output: 'standalone',
};

export default nextConfig;
