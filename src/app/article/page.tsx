"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState, Suspense } from "react";

function ArticleContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const title = searchParams.get("t") || "";
  const summary = searchParams.get("s") || "";
  const source = searchParams.get("src") || "";
  const category = searchParams.get("c") || "";
  const url = searchParams.get("u") || "";

  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ news: [{ title, summary }] }),
    })
      .then((r) => r.json())
      .then((data) => setAnalysis(data.data?.[0] || "分析失败"))
      .catch(() => setAnalysis("请求失败"))
      .finally(() => setLoading(false));
  }, [title, summary]);

  return (
    <div className="min-h-screen bg-white">
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-xl border-b border-black/5">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
          <button onClick={() => router.back()} className="text-sm text-[#0071e3] hover:opacity-70 transition-opacity">← 返回</button>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-[#6366f1] bg-purple-50 px-3 py-1 rounded-full">{category}</span>
            <span className="text-[11px] text-[#86868b]">{source}</span>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold leading-snug text-[#1d1d1f] mb-6">{title}</h1>

        {/* 醒目阅读原文按钮 */}
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1d1d1f] text-white text-sm font-medium hover:bg-[#333] transition-colors mb-10 shadow-md"
          >
            在新标签页阅读全文 ↗
          </a>
        )}

        {/* RSS 摘要 */}
        <p className="text-lg text-[#86868b] leading-relaxed mb-16">{summary}</p>

        {/* 如果没有外链，提醒 */}
        {!url && (
          <p className="text-sm text-[#86868b] mb-16 italic">摘要仅展示 RSS 提要内容，完整文章请访问原文网站</p>
        )}

        <div className="h-px bg-gradient-to-r from-[#6366f1] to-transparent mb-12" />

        {/* AI 分析 */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6366f1] to-[#a855f7] flex items-center justify-center text-white text-sm font-bold">AI</div>
          <span className="text-lg font-semibold text-[#1d1d1f]">深度分析</span>
        </div>

        {loading ? (
          <div className="space-y-3 animate-pulse">
            <div className="h-4 bg-[#f5f5f7] rounded w-full" />
            <div className="h-4 bg-[#f5f5f7] rounded w-5/6" />
            <div className="h-4 bg-[#f5f5f7] rounded w-4/6" />
          </div>
        ) : (
          <div className="text-[15px] text-[#1d1d1f] leading-loose whitespace-pre-wrap">{analysis}</div>
        )}
      </div>
    </div>
  );
}

export default function ArticlePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center"><p className="text-[#86868b]">加载中...</p></div>}>
      <ArticleContent />
    </Suspense>
  );
}