export interface NewsSource {
  name: string;
  url: string;           // RSS 地址
  type: "rss";
  baseUrl: string;
}

export const newsSources: NewsSource[] = [
  {
    name: "IT之家",
    url: "https://www.ithome.com/rss",
    type: "rss",
    baseUrl: "https://www.ithome.com",
  },
  {
    name: "Solidot",
    url: "https://www.solidot.org/index.rss",
    type: "rss",
    baseUrl: "https://www.solidot.org",
  },
  {
    name: "少数派",
    url: "https://sspai.com/feed",
    type: "rss",
    baseUrl: "https://sspai.com",
  },
  {
    name: "开源中国",
    url: "https://www.oschina.net/news/rss",
    type: "rss",
    baseUrl: "https://www.oschina.net",
  },
  {
    name: "极客公园",
    url: "https://www.geekpark.net/feed",
    type: "rss",
    baseUrl: "https://www.geekpark.net",
  },
  {
    name: "ReadHub",
    url: "https://readhub.cn/topics/rss",
    type: "rss",
    baseUrl: "https://readhub.cn",
  },
  {
    name: "华尔街见闻",
    url: "https://wallstreetcn.com/rss",
    type: "rss",
    baseUrl: "https://wallstreetcn.com",
  },
  {
    name: "财联社",
    url: "https://www.cls.cn/rss",
    type: "rss",
    baseUrl: "https://www.cls.cn",
  },
  {
    name: "InfoQ",
    url: "https://www.infoq.cn/feed",
    type: "rss",
    baseUrl: "https://www.infoq.cn",
  },
];