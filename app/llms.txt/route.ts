import { formatLlmsTxt } from "@/lib/citations";

export function GET() {
  return new Response(formatLlmsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
