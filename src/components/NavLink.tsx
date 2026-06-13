"use client";

import Link from "next/link";
import { useState } from "react";

export default function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={href}
      className="relative py-1 text-[13px] text-[#86868b] transition-colors duration-300"
      style={{ color: hovered ? "#1d1d1f" : "#86868b" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
      {/* 下划线动画 */}
      <span
        className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-[#0071e3] to-[#6366f1] transition-all duration-300 rounded-full"
        style={{
          width: hovered ? "100%" : "0%",
          opacity: hovered ? 1 : 0,
        }}
      />
    </Link>
  );
}