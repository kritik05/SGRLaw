import { z } from "zod";

export const errorSchemas = {
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  news: {
    list: {
      method: "GET" as const,
      path: "/api/news" as const,
      responses: {
        200: z.array(
          z.object({
            title: z.string(),
            description: z.string(),
            url: z.string(),
            publishedAt: z.string(),
            source: z.string(),
            imageUrl: z.string().optional(),
          }),
        ),
        500: errorSchemas.internal,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
