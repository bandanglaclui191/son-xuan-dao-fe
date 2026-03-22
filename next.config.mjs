/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
    images: {
      remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3000', // Cho phép lấy ảnh từ port 3000
        pathname: '/images/**', // Cho phép tất cả ảnh trong thư mục images
      },
    ],
  },
};

export default nextConfig;
