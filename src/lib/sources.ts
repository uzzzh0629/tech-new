export interface NewsSource {
  name: string;        // 来源名称，如 "36氪"
  url: string;         // 网页地址
  selectors: {
    container: string;  // 每条新闻的外层容器
    title: string;      // 标题选择器
    link: string;       // 链接选择器
    summary?: string;   // 摘要选择器（可选）
  };
  baseUrl: string;     // 用于拼接相对链接
}

// 新闻源配置
export const newsSources: NewsSource[] = [
  {
    name: "IT之家",
    url: "https://www.ithome.com",
    selectors: {
      container: ".new-list .new",       // 每条新闻的外框
      title: ".title a",                  // 标题
      link: ".title a",                   // 链接
    },
    baseUrl: "https://www.ithome.com",
  },
  {
    name: "Solidot",
    url: "https://www.solidot.org",
    selectors: {
      container: ".block_m",              // 每条新闻外框
      title: ".bg_htit a, .bg_htit b a",  // 标题
      link: ".bg_htit a",                 // 链接
      summary: ".p_mainnew",              // 摘要
    },
    baseUrl: "https://www.solidot.org",
  },
];