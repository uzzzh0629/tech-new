import { NextResponse } from "next/server";
import { scrapeAll } from "@/lib/scraper";

// GET /api/news —— 前端调用这个接口获取新闻
export async function GET() {
  try {
    const news = await scrapeAll();
    return NextResponse.json({
      success: true,
      count: news.length,
      data: news,
      updatedAt: new Date().toISOString(),
    });
    } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}