import * as cheerio from "cheerio";
import { newsSources, type NewsSource } from "./sources";

// 单条新闻的数据结构
export interface NewsItem {
  title: string;
  url: string;
  summary: string;
  source: string;
  publishedAt: string;
  category: string;
}

// 抓取单个新闻源
async function scrapeSource(source: NewsSource): Promise<NewsItem[]> {
  console.log(`🔄 正在抓取: ${source.name}`);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    // 模拟真实浏览器请求头，防止被反爬
    const res = await fetch(source.url, {
      signal: controller.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
      },
    });

    clearTimeout(timeout);

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const html = await res.text();
    const $ = cheerio.load(html);
    const items: NewsItem[] = [];

    $(source.selectors.container).each((_, el) => {
      const titleEl = $(el).find(source.selectors.title).first();
      const linkEl = $(el).find(source.selectors.link).first();
      const summaryEl = source.selectors.summary
        ? $(el).find(source.selectors.summary).first()
        : null;

      const title = titleEl.text().trim();
      let url = linkEl.attr("href") || "";

      if (!title || title.length < 5) return;

      // 拼接完整链接
      if (url && !url.startsWith("http")) {
        url = source.baseUrl.replace(/\/+$/, "") + "/" + url.replace(/^\/+/, "");
      }

      const summary = summaryEl
        ? summaryEl.text().trim().slice(0, 200)
        : title;

      // 智能分类
      const category = classifyCategory(title);

      items.push({
        title,
        url,
        summary: summary || title,
        source: source.name,
        publishedAt: "刚刚",
        category,
      });
    });

    console.log(`✅ ${source.name}: 抓到 ${items.length} 条`);
    return items.slice(0, 10); // 每个源最多 10 条
    } catch (err: unknown) {
    clearTimeout(timeout);
    const message = err instanceof Error ? err.message : String(err);
    console.error(`❌ ${source.name}: ${message}`);
    return [];
  }
}

// 简单关键词分类
function classifyCategory(title: string): string {
  const t = title.toLowerCase();
  if (/ai|人工智能|gpt|大模型|deepseek|机器学习|神经网络|chatgpt/.test(t)) return "AI";
  if (/芯片|制程|nvidia|intel|amd|高通|处理器|gpu|cpu/.test(t)) return "芯片";
  if (/iphone|mac|ipad|apple|苹果|手机|笔记本|硬件/.test(t)) return "硬件";
  if (/windows|linux|系统|软件|app|ios|android/.test(t)) return "软件";
  if (/spacex|nasa|火箭|卫星|航天|太空/.test(t)) return "航天";
  if (/机器人|robot|optimus|自动驾驶/.test(t)) return "机器人";
  if (/特斯拉|tesla|电动车|新能源|电池/.test(t)) return "汽车";
  return "科技";
}

// 主函数：抓取所有源
export async function scrapeAll(): Promise<NewsItem[]> {
  const results = await Promise.all(
    newsSources.map((source) => scrapeSource(source))
  );

  // 合并 + 去重 + 打乱
  const all = results.flat();
  const seen = new Set<string>();
  const unique = all.filter((item) => {
    if (seen.has(item.title)) return false;
    seen.add(item.title);
    return true;
  });

  // 简单随机打乱，避免同一来源扎堆
  return unique.sort(() => Math.random() - 0.5);
}