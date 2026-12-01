import { routing } from "@/i18n/routing";
import { formatMirror, getPageCitation } from "@/lib/citations";
import { type Locale } from "@/lib/business";
import { type PageKey } from "@/lib/seo";

const plain = { "Content-Type": "text/plain; charset=utf-8" };

export async function mirrorResponse(
  params: Promise<{ locale: string }> | { locale: string },
  page: PageKey
): Promise<Response> {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) {
    return new Response("Not found", { status: 404, headers: plain });
  }
  const body = formatMirror(getPageCitation(locale as Locale, page));
  return new Response(body, { headers: plain });
}
