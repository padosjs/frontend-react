/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  // output: "export" => 동적페이지(ex [boardId], SSR 등) 배포 시 정적 out 폴더 export 안 됨
};

export default nextConfig;
