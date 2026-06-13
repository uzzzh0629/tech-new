"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

const categoryColors: Record<string, string> = {
  AI: "#6366f1",
  芯片: "#ec4899",
  硬件: "#0071e3",
  软件: "#10b981",
  航天: "#8b5cf6",
  机器人: "#a855f7",
  汽车: "#14b8a6",
  金融: "#f59e0b",
  安全: "#ef4444",
  商业: "#f97316",
  科技: "#6b7280",
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function NewsCard({ item, index }: { item: any; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50 });
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(false);

  const c = categoryColors[item.category] || "#6b7280";

  const move = (e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (y - 0.5) * -18, y: (x - 0.5) * 18 });
    setGlare({ x: x * 100, y: y * 100 });
  };

  const leave = () => {
    setTilt({ x: 0, y: 0 });
    setGlare({ x: 50, y: 50 });
    setPressed(false);
    setHovered(false);
  };

  const goDetail = () => {
    const params = new URLSearchParams({
      t: item.title || "",
      s: item.summary || "",
      src: item.source || "",
      c: item.category || "",
      u: item.url || "",
    });
    router.push(`/article?${params.toString()}`);
  };

  return (
    <article
      ref={cardRef}
      className="card-aura group animate-fade-in select-none"
      style={{ perspective: "1000px", animationDelay: `${0.1 * index}s` }}
      onMouseMove={move}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={leave}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => { setPressed(false); goDetail(); }}
    >
      <div
        className="relative bg-white rounded-2xl p-6 overflow-hidden cursor-pointer border border-black/5"
        style={{
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${pressed ? 0.96 : hovered ? 1.04 : 1})`,
          transformStyle: "preserve-3d",
          transition: hovered ? "transform 0.08s ease-out" : "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
          boxShadow: hovered
            ? `${-tilt.y}px ${-tilt.x * 0.8}px 40px rgba(0,0,0,0.07), ${-tilt.y * 1.5}px ${-tilt.x}px 80px rgba(0,0,0,0.04), inset 0 0 0 1px ${c}20`
            : "0 1px 3px rgba(0,0,0,0.03)",
        }}
      >
        <div className="absolute inset-0 pointer-events-none z-0 transition-opacity duration-500 rounded-2xl"
          style={{ opacity: hovered ? 0.5 : 0, background: `radial-gradient(ellipse at ${glare.x}% ${glare.y}%, ${c}15 0%, transparent 60%)` }} />
        <div className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-300 rounded-2xl" style={{ opacity: hovered ? 1 : 0 }}>
          <div className="absolute inset-0 rounded-2xl"
            style={{ background: `radial-gradient(circle 200px at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.3) 25%, transparent 55%)` }} />
        </div>
        <div className="absolute top-0 left-6 right-6 h-[4px] rounded-b-full transition-all duration-500 z-20"
          style={{ background: `linear-gradient(90deg, ${c}, ${c}88, transparent)`, opacity: hovered ? 1 : 0, transform: hovered ? "scaleX(1)" : "scaleX(0.3)" }} />

        <div style={{ transform: "translateZ(30px)", zIndex: 5, position: "relative" }}>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-3 h-3 rounded-full transition-all duration-200"
              style={{ background: c, transform: hovered ? "scale(1.5)" : "scale(1)", boxShadow: hovered ? `0 0 12px ${c}60` : "none" }} />
            <span className="text-[11px] font-bold uppercase transition-all duration-200"
              style={{ color: c, letterSpacing: hovered ? "0.1em" : "0.05em" }}>{item.category}</span>
          </div>
          <h3 className="text-[17px] font-semibold leading-snug mb-3 transition-all duration-200"
            style={{ color: hovered ? c : "#1d1d1f", transform: `translateX(${tilt.y * 0.2}px)` }}>{item.title}</h3>
          <p className="text-[13px] text-[#86868b] leading-relaxed mb-5 line-clamp-3 transition-all duration-200"
            style={{ transform: `translateX(${tilt.y * 0.12}px)` }}>{item.summary}</p>
          <div className="flex items-center justify-between pt-4 border-t border-black/5"
            style={{ transform: `translateX(${tilt.y * 0.06}px)` }}>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] text-white font-bold transition-all duration-200"
                style={{ background: `linear-gradient(135deg, ${c}, ${c}cc)`, boxShadow: hovered ? `0 2px 8px ${c}40` : "none" }}>{item.source?.charAt(0)}</span>
              <span className="text-xs text-[#86868b]">{item.source}</span>
            </div>
            <span className="text-[11px] text-[#86868b]">{item.publishedAt}</span>
          </div>
        </div>
      </div>
    </article>
  );
}