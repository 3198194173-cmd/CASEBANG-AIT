import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Casebang — AI 工具集",
  description: "Casebang 内部 AI 工具门户，聚合 TK 素材分析等模块。",
  themeColor: "#ebebeb",
  openGraph: {
    title: "Casebang — AI 工具集",
    description: "Casebang 内部 AI 工具门户，聚合 TK 素材分析等模块。",
    url: "https://casebang.tech",
    images: ["/huyml/Images/image-sharing.jpg"],
  },
  icons: {
    icon: "/huyml/Images/Favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
