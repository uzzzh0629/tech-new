"use client";

import { useEffect, useState } from "react";
import NewsCard from "./NewsCard";
import Pressable from "./Pressable";

interface NewsItem {
  title: string;
  summary: string;
  source: string;
  category: string;
  publishedAt: string;
}

export default function NewsList() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/news")
      .then((r) => r.json())
      .then((json) => setNews(json.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const now = new Date();
  const w = ["日", "一", "二", "三", "四", "五", "六"];
  const dateStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(now.getDate()).padStart(2, "0")} · 星期${w[now.getDay()]}`;
  const mid = Math.ceil(news.length / 2);

  return (
    <>
      <div className="bg-white pb-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs text-[#86868b] mb-2 tracking-wide">{dateStr}</p>
              <h2 className="text-3xl font-bold">
                <span className="text-gradient-warm">今日</span> 热点
              </h2>
            </div>
            <div className="flex gap-2 flex-wrap">
              {["全部", "AI", "硬件", "软件", "航天", "芯片"].map((label, i) => (
                <Pressable key={label} active={i === 0}>
                  <span className={`text-xs font-medium px-4 py-2 rounded-full inline-block ${i === 0 ? "bg-[#1d1d1f] text-white" : "text-[#86868b] bg-[#f5f5f7]"}`}>{label}</span>
                </Pressable>
              ))}
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="pb-24 pt-12 text-center"><p className="text-[#86868b]">正在抓取...</p></div>
      ) : news.length === 0 ? (
        <div className="pb-24 pt-12 text-center"><p className="text-[#86868b]">暂无新闻</p></div>
      ) : (
        <>
          <div className="bg-gradient-to-b from-white via-blue-50/30 to-white pb-6 pt-4">
            <div className="max-w-6xl mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {news.slice(0, mid).map((item, i) => (
                  <NewsCard key={i} item={item} index={i} />
                ))}
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-b from-white via-purple-50/30 to-white pb-24 pt-4">
            <div className="max-w-6xl mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {news.slice(mid).map((item, i) => (
                  <NewsCard key={i} item={item} index={i + mid} />
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}