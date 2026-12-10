import { buildLlmsFullTxt } from "@/lib/seo/llms-full";
import { loadHomeModifiedDay } from "@/lib/seo/home-modified";
import { SITE_URL } from "@/lib/seo/site";
import { loadSupplierNames } from "@/lib/seo/supplier-names";

// Supplier list and home date follow the admin area: read them on every request, so a failed read affects that request only.
export const dynamic = "force-dynamic";

export async function GET() {
  const [suppliers, homeDay] = await Promise.all([loadSupplierNames(), loadHomeModifiedDay()]);
  const body = buildLlmsFullTxt(SITE_URL, suppliers, homeDay);
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
