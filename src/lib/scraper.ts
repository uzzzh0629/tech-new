import * as cheerio from "cheerio";
import { newsSources, type NewsSource } from "./sources";

export interface NewsItem {
  title: string;
  url: string;
  summary: string;
  source: string;
  publishedAt: string;
  category: string;
}

async function scrapeSource(source: NewsSource): Promise<NewsItem[]> {
  console.log(`🔄 正在抓取: ${source.name}`);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(source.url, {
      signal: controller.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        Accept: "application/rss+xml, application/xml, text/xml, */*",
      },
    });

    clearTimeout(timeout);

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const xml = await res.text();
    const $ = cheerio.load(xml, { xml: true });
    const items: NewsItem[] = [];

    $("item, entry").each((_, el) => {
      const titleEl = $(el).find("title").first();
      const linkEl = $(el).find("link").first();
      const descEl = $(el).find("description, summary, content").first();

      const title = titleEl.text().trim();
      let url = linkEl.attr("href") || linkEl.text().trim() || "";

      if (!title || title.length < 5) return;

      const rawDesc = descEl.text().trim();
      const summary = rawDesc.replace(/<[^>]*>/g, "").slice(0, 500) || title;

      items.push({
        title,
        url,
        summary: summary || title,
        source: source.name,
        publishedAt: "刚刚",
        category: classifyCategory(title),
      });
    });

    console.log(`✅ ${source.name}: 抓到 ${items.length} 条`);
    return items.slice(0, 20);
  } catch (err: unknown) {
    clearTimeout(timeout);
    const message = err instanceof Error ? err.message : String(err);
    console.error(`❌ ${source.name}: ${message}`);
    return [];
  }
}

function classifyCategory(title: string): string {
  const t = title.toLowerCase();

  if (/ai|人工智能|gpt|大模型|llm|chatgpt|deepseek|机器学习|神经网络|claude|gemini|文心|通义|kimi|copilot|智能体|agent/.test(t)) return "AI";
  if (/芯片|制程|nvidia|intel|amd|高通|处理器|gpu|cpu|半导体|台积电|三星|海力士|美光|arm|risc.?v/.test(t)) return "芯片";
  if (/iphone|mac|ipad|apple|苹果|手机|笔记本|硬件|watch|airpods|vision\s*pro/.test(t)) return "硬件";
  if (/windows|linux|系统|软件|app|ios|android|chrome|浏览器|更新|版本|发布/.test(t)) return "软件";
  if (/spacex|nasa|火箭|卫星|航天|太空|星际|月球|火星|blue\s*origin/.test(t)) return "航天";
  if (/机器人|robot|optimus|自动驾驶|无人驾驶|figure|波士顿动力/.test(t)) return "机器人";
  if (/特斯拉|tesla|电动车|新能源|电池|充电|比亚迪|蔚来|理想|小鹏|小米汽车|华为汽车/.test(t)) return "汽车";
  if (/股票|股市|A股|港股|美股|基金|期货|外汇|债券|牛市|熊市|涨跌|涨停|跌停|央行|利率|加息|降息|通胀|CPI|GDP/.test(t)) return "金融";
  if (/比特币|以太坊|加密货币|区块链|bitcoin|ethereum|web3|defi|nft/.test(t)) return "金融";
  if (/银行|保险|券商|投行|分红|股息/.test(t)) return "金融";
  if (/安全|攻击|漏洞|黑客|勒索|数据泄露|隐私/.test(t)) return "安全";
  if (/融资|上市|收购|股价|市值|财报|投资|美元|亿元/.test(t)) return "商业";
  if (/meta|google|微软|microsoft|亚马逊|amazon|openai|字节|腾讯|阿里|百度|华为|小米/.test(t)) return "科技";

  return "科技";
}

export async function scrapeAll(): Promise<NewsItem[]> {
  const results = await Promise.all(
    newsSources.map((source) => scrapeSource(source))
  );

  const all = results.flat();
  const seen = new Set<string>();
  const unique = all.filter((item) => {
    if (seen.has(item.title)) return false;
    seen.add(item.title);
    return true;
  });

  return unique.sort(() => Math.random() - 0.5);
}