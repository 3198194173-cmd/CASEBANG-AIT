import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://casebang.tech";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Casebang — AI 工具集",
  description: "Casebang 内部 AI 工具门户，聚合 TK 素材分析等模块。",
  openGraph: {
    title: "Casebang — AI 工具集",
    description: "Casebang 内部 AI 工具门户，聚合 TK 素材分析等模块。",
    url: siteUrl,
    images: ["/huyml/Images/Favicon.png"],
  },
  icons: {
    icon: "/huyml/Images/Favicon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#ebebeb",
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
