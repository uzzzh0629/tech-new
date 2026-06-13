import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || "",
  baseURL: process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com",
});

export async function analyzeNews(title: string, summary: string): Promise<string> {
  if (!process.env.DEEPSEEK_API_KEY) {
    return "未配置 DeepSeek API Key";
  }

  try {
    const response = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `你是一位资深科技分析师。对每条新闻用中文输出以下三点，每点一行：

核心观点：用一句话总结这条新闻的核心内容
趋势关键词：一个词或短语（如：利好芯片产业、行业利好、重大突破、短期炒作）
分析师点评：一句评价（如：值得持续关注、短期影响有限、改变行业格局的重大事件）

不要使用任何表情符号。直接输出，不要 JSON 格式。`,
        },
        {
          role: "user",
          content: `标题：${title}\n内容：${summary}`,
        },
      ],
      temperature: 0.7,
      max_tokens: 300,
    });

    return response.choices[0]?.message?.content || "分析失败";
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("AI 分析失败:", message);
    return "AI 分析暂时不可用";
  }
}

export async function analyzeBatch(
  news: { title: string; summary: string }[],
  limit = 5
): Promise<string[]> {
  const results: string[] = [];
  for (let i = 0; i < Math.min(news.length, limit); i++) {
    const item = news[i];
    results.push(await analyzeNews(item.title, item.summary));
  }
  return results;
}