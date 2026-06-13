import { NextResponse } from "next/server";
import { scrapeAll, type NewsItem } from "@/lib/scraper";

let cachedNews: NewsItem[] = [];
let lastScraped = 0;
const CACHE_TTL = 5 * 60 * 60 * 1000;

export async function GET() {
  try {
    const now = Date.now();
    if (cachedNews.length > 0 && now - lastScraped < CACHE_TTL) {
      return NextResponse.json({
        success: true,
        count: cachedNews.length,
        cached: true,
        data: cachedNews,
        updatedAt: new Date(lastScraped).toISOString(),
      });
    }

    const news = await scrapeAll();
    cachedNews = news;
    lastScraped = now;

    return NextResponse.json({
      success: true,
      count: news.length,
      cached: false,
      data: news,
      updatedAt: new Date().toISOString(),
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}