import { NextResponse } from "next/server";
import { analyzeBatch } from "@/lib/ai";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { news } = body;

    if (!news || !Array.isArray(news)) {
      return NextResponse.json(
        { success: false, error: "请提供新闻数组" },
        { status: 400 }
      );
    }

    const analyses = await analyzeBatch(news, 3);

    return NextResponse.json({
      success: true,
      data: analyses,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}