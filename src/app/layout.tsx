import type { Metadata } from "next";
import NavLink from "@/components/NavLink";
import "./globals.css";

export const metadata: Metadata = {
  title: "TechDaily - 全球科技资讯",
  description: "每天呈现全球最新科技资讯，AI 智能分析",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-white text-[#1d1d1f] antialiased selection:bg-[#0071e3]/20">

        {/* 毛玻璃导航栏 */}
        <nav className="glass sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
            <span className="text-lg font-extrabold tracking-tight text-gradient-blue select-none">
              TechDaily
            </span>
            <div className="flex items-center gap-8">
              <NavLink href="/">首页</NavLink>
              <NavLink href="#">AI 分析</NavLink>
              <NavLink href="#">关于</NavLink>
            </div>
          </div>
        </nav>

        <main>{children}</main>

        {/* 底部 */}
        <footer className="border-t border-black/5 bg-gradient-to-b from-white via-[#fafafa] to-[#f0f0f5]">
          <div className="max-w-6xl mx-auto px-6 py-10 flex items-center justify-between text-[13px] text-[#86868b]">
            <p>© 2026 TechDaily. Powered by AI.</p>
            <div className="flex gap-6">
              <NavLink href="#">Twitter</NavLink>
              <NavLink href="#">GitHub</NavLink>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}