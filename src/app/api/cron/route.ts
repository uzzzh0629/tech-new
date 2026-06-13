import { NextResponse } from "next/server";
import { scrapeAll } from "@/lib/scraper";
import { analyzeBatch } from "@/lib/ai";

// GET /api/cron —— 被外部定时服务调用
export async function GET() {
  console.log("⏰ 定时抓取启动...");
  
  try {
    // 1. 抓取新闻
    const news = await scrapeAll();
    console.log(`抓取完成: ${news.length} 条`);

    // 2. AI 分析前 5 条
    if (process.env.DEEPSEEK_API_KEY && news.length > 0) {
      console.log("AI 分析中...");
      const analyses = await analyzeBatch(news.slice(0, 5), 5);
      console.log(`AI 分析完成: ${analyses.length} 条`);
    }

    return NextResponse.json({
      success: true,
      count: news.length,
      time: new Date().toISOString(),
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}