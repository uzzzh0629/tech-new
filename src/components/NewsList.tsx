"use client";

import { useEffect, useState } from "react";
import NewsCard from "./NewsCard";
import type { NewsItem } from "@/types/news";

const tags = ["全部", "AI", "芯片", "硬件", "软件", "航天", "机器人", "金融", "安全", "商业", "科技"];

export default function NewsList() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTag, setActiveTag] = useState("全部");

  useEffect(() => {
    fetch("/api/news")
      .then((r) => r.json())
      .then((json) => setNews(json.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = activeTag === "全部" ? news : news.filter((item) => item.category === activeTag);

  const now = new Date();
  const w = ["日", "一", "二", "三", "四", "五", "六"];
  const dateStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(now.getDate()).padStart(2, "0")} · 星期${w[now.getDay()]}`;
  const mid = Math.ceil(filtered.length / 2);

  return (
    <>
      <div className="bg-white pb-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs text-[#86868b] mb-2 tracking-wide">{dateStr}</p>
              <h2 className="text-3xl font-bold">
                <span className="text-gradient-warm">{activeTag === "全部" ? "今日" : activeTag}</span>
                <span> 热点</span>
              </h2>
            </div>
            <div className="flex gap-2 flex-wrap">
              {tags.map((label) => {
                const isActive = activeTag === label;
                return (
                  <button
                    key={label}
                    onClick={() => setActiveTag(label)}
                    className={`
                      group relative text-xs font-medium px-4 py-2 rounded-full select-none
                      transition-all duration-300 ease-out
                      ${isActive
                        ? "bg-[#1d1d1f] text-white shadow-lg shadow-black/10 scale-100"
                        : "text-[#86868b] bg-[#f5f5f7] hover:bg-[#eeeef0] hover:text-[#1d1d1f] hover:shadow-md hover:scale-105 active:scale-95"
                      }
                    `}
                  >
                    {label}
                    {!isActive && (
                      <span className="absolute inset-0 rounded-full bg-[#0071e3]/0 group-hover:bg-[#0071e3]/5 transition-colors duration-300" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="pb-24 pt-12 text-center"><p className="text-[#86868b]">正在抓取...</p></div>
      ) : filtered.length === 0 ? (
        <div className="pb-24 pt-12 text-center"><p className="text-[#86868b]">该分类暂无新闻</p></div>
      ) : (
        <>
          <div className="bg-gradient-to-b from-white via-blue-50/30 to-white pb-6 pt-4">
            <div className="max-w-6xl mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filtered.slice(0, mid).map((item, i) => (
                  <NewsCard key={i} item={item} index={i} />
                ))}
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-b from-white via-purple-50/30 to-white pb-24 pt-4">
            <div className="max-w-6xl mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filtered.slice(mid).map((item, i) => (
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