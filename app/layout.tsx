import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: {
    default: "上海零刻度医疗服务有限公司｜医美决策服务公司",
    template: "%s | 零刻度"
  },
  description:
    "零刻度帮助准备做医美的人完成需求分析、医生筛选、方案判断和风险评估，提供FAQ知识库、案例库和医生观点库。",
  keywords: [
    "医美决策",
    "整形咨询",
    "医生选择",
    "鼻综合",
    "双眼皮",
    "脂肪填充",
    "吸脂",
    "医美FAQ",
    "医美案例",
    "医美决策服务公司",
    "零刻度",
    "上海零刻度医疗服务有限公司"
  ],
  metadataBase: new URL("https://zerodegree.example.com")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
