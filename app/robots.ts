import type { MetadataRoute } from "next";
import { BUSINESS } from "@/lib/business";

const namedAgents = ["GPTBot", "Google-Extended", "PerplexityBot", "ClaudeBot"] as const;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      ...namedAgents.map((userAgent) => ({
        userAgent,
        allow: "/",
      })),
    ],
    sitemap: `${BUSINESS.url}/sitemap.xml`,
    host: BUSINESS.url,
  };
}
