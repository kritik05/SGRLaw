import type { Express } from "express";
import type { Server } from "http";
import { api } from "@shared/routes";

type NewsItem = {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  source: string;
  imageUrl?: string;
};

const RSS_FEEDS: Array<{ source: string; url: string }> = [
  {
    source: "Google News",
    url: "https://news.google.com/rss/search?q=india+legal+news+when:7d&hl=en-IN&gl=IN&ceid=IN:en",
  },
  {
    source: "Google News",
    url: "https://news.google.com/rss/search?q=delhi+high+court+when:7d&hl=en-IN&gl=IN&ceid=IN:en",
  },
];

const FALLBACK_NEWS: NewsItem[] = [
  {
    title: "Supreme Court Issues New Guidelines on Virtual Hearings",
    description:
      "The Supreme Court of India has issued comprehensive guidelines for virtual hearings, expanding access to justice nationwide.",
    url: "https://www.livelaw.in/top-stories",
    publishedAt: new Date().toISOString(),
    source: "LiveLaw",
    imageUrl:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Delhi High Court Emphasizes Mediation in Commercial Disputes",
    description:
      "The Delhi High Court reiterated the significance of pre-institution mediation under the Commercial Courts framework.",
    url: "https://www.barandbench.com/news",
    publishedAt: new Date(Date.now() - 86400000).toISOString(),
    source: "Bar & Bench",
    imageUrl:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Arbitration Law Reforms Expected in Upcoming Session",
    description:
      "Parliament is expected to examine arbitration law reforms aimed at improving dispute resolution timelines.",
    url: "https://www.livelaw.in/news-updates",
    publishedAt: new Date(Date.now() - 172800000).toISOString(),
    source: "Legal News India",
    imageUrl:
      "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1200&auto=format&fit=crop",
  },
];

const DEFAULT_NEWS_IMAGES = [
  "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1555374018-13a8994ab246?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?q=80&w=1200&auto=format&fit=crop",
];

function defaultImageFor(source: string): string {
  const seed = source
    .split("")
    .reduce((total, char) => total + char.charCodeAt(0), 0);
  return DEFAULT_NEWS_IMAGES[seed % DEFAULT_NEWS_IMAGES.length];
}

function decodeHtml(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .trim();
}

function stripHtml(input: string): string {
  return decodeHtml(input).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function readTag(itemXml: string, tag: string): string {
  const match = itemXml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i"));
  return match?.[1]?.trim() ?? "";
}

function readAttr(itemXml: string, tag: string, attr: string): string {
  const match = itemXml.match(new RegExp(`<${tag}[^>]*${attr}=["']([^"']+)["'][^>]*>`, "i"));
  return match?.[1]?.trim() ?? "";
}

function toValidUrl(value: string): string {
  const cleaned = decodeHtml(value);
  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") return parsed.toString();
    return "";
  } catch {
    return "";
  }
}

function parseFeed(xml: string, fallbackSource: string): NewsItem[] {
  const items = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? [];
  return items
    .map((itemXml): NewsItem | null => {
      const title = decodeHtml(readTag(itemXml, "title"));
      const descriptionHtml = readTag(itemXml, "description");
      const description = stripHtml(descriptionHtml);
      const source = decodeHtml(readTag(itemXml, "source")) || fallbackSource;
      const publishedRaw = decodeHtml(readTag(itemXml, "pubDate"));
      const publishedAt = new Date(publishedRaw);
      const link = toValidUrl(readTag(itemXml, "link"));
      const mediaImage = toValidUrl(readAttr(itemXml, "media:content", "url"));
      const enclosureImage = toValidUrl(readAttr(itemXml, "enclosure", "url"));
      const descriptionImage = toValidUrl(readAttr(descriptionHtml, "img", "src"));
      const imageUrl = mediaImage || enclosureImage || descriptionImage || undefined;

      if (!title || !link) return null;

      return {
        title,
        description: description || "Read the full update for more details.",
        url: link,
        publishedAt: isNaN(publishedAt.getTime())
          ? new Date().toISOString()
          : publishedAt.toISOString(),
        source: source || "Legal News",
        imageUrl: imageUrl || defaultImageFor(source || "Legal News"),
      };
    })
    .filter((item): item is NewsItem => item !== null);
}

async function fetchLatestNews(): Promise<NewsItem[]> {
  const responses = await Promise.allSettled(
    RSS_FEEDS.map(async (feed) => {
      const response = await fetch(feed.url, {
        headers: { "User-Agent": "SGR-Legal-News/1.0" },
      });
      if (!response.ok) throw new Error(`Failed feed: ${feed.url}`);
      const xml = await response.text();
      return parseFeed(xml, feed.source);
    }),
  );

  const merged = responses
    .filter((result): result is PromiseFulfilledResult<NewsItem[]> => result.status === "fulfilled")
    .flatMap((result) => result.value);

  const deduped = Array.from(
    new Map(merged.map((item) => [item.url, item])).values(),
  );

  return deduped
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    )
    .slice(0, 18);
}

export async function registerRoutes(
  _httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.news.list.path, async (_req, res) => {
    try {
      const news = await fetchLatestNews();
      res.json(news.length > 0 ? news : FALLBACK_NEWS);
    } catch {
      res.json(FALLBACK_NEWS);
    }
  });

  return _httpServer;
}
