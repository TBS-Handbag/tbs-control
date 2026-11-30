import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // test trên điện thoại qua LAN khi dev
  allowedDevOrigins: ["192.168.137.1"],
  // client giữ payload trang dynamic 60s: quay lại trang khu vực/máy vừa xem không gọi server; server action revalidatePath vẫn xoá cache ngay
  experimental: { staleTimes: { dynamic: 60 } },
};

export default nextConfig;
