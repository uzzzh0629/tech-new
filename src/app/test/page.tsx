"use client";

import { useState } from "react";

export default function TestAI() {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const testAI = async () => {
    setLoading(true);
    setResult("正在请求 AI...");

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          news: [
            {
              title: "Apple 发布全新 M6 芯片",
              summary: "苹果发布 M6 芯片，采用 2nm 工艺，性能提升 40%。",
            },
          ],
        }),
      });

            const data = await res.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (err: unknown) {
      setResult("请求失败: " + (err instanceof Error ? err.message : String(err)));
    }

    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-10">
      <h1 className="text-2xl font-bold mb-6">🧪 AI 分析测试</h1>

      <button
        onClick={testAI}
        disabled={loading}
        className="px-6 py-3 bg-black text-white rounded-full text-sm font-medium disabled:opacity-50"
      >
        {loading ? "分析中..." : "点击测试 DeepSeek AI"}
      </button>

      <pre className="mt-8 p-6 bg-gray-50 rounded-xl text-xs overflow-auto max-h-96">
        {result || "尚未测试"}
      </pre>
    </div>
  );
}