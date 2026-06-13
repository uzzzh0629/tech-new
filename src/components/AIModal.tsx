"use client";

import { useEffect, useState } from "react";

export default function AIModal({
  title,
  summary,
  onClose,
}: {
  title: string;
  summary: string;
  onClose: () => void;
}) {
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl border border-black/5">
        <h3 className="text-lg font-semibold mb-4">AI 分析</h3>
        <div className="mb-4">
          <p className="text-sm font-medium text-[#1d1d1f]">{title}</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-xl max-h-60 overflow-y-auto">
          {loading ? (
            <p className="text-sm text-[#86868b]">分析中...</p>
          ) : (
            <p className="text-sm text-[#1d1d1f] whitespace-pre-wrap">{analysis}</p>
          )}
        </div>
        <button
          onClick={onClose}
          className="mt-4 w-full py-2 rounded-full text-sm bg-[#f5f5f7] hover:bg-[#eeeef0] transition-colors"
        >
          关闭
        </button>
      </div>
    </div>
  );
}