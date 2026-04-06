import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "个人资产分析看板",
  description: "基于 Next.js 的中文个人财务可视化看板"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
