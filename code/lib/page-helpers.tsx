import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Blocks } from "@/components/blocks/Blocks";
import { getPage, getSite } from "./content";

/** Share-preview image used when a page sets no `ogImage` (1200 × 630). */
const DEFAULT_OG_IMAGE = "/images/og/default.jpg";

export function pagePath(segments: string[]): string {
  return segments.length ? `/${segments.join("/")}` : "/";
}

export function pageMetadata(siteKey: string, segments: string[]): Metadata {
  const page = getPage(siteKey, segments);
  const site = getSite(siteKey);
  if (!page || !site) return {};
  const isHome = segments.length === 0;
  const ogImage = page.ogImage ?? DEFAULT_OG_IMAGE;
  return {
    title: isHome ? { absolute: `${site.name} | ${page.title}` } : page.title,
    description: page.description,
    alternates: { canonical: pagePath(segments) },
    openGraph: {
      title: page.title,
      description: page.description,
      url: pagePath(segments),
      images: [{ url: ogImage, width: 1200, height: 630, alt: page.title }],
    },
    twitter: { card: "summary_large_image", images: [ogImage] },
  };
}

export function ContentPage({ siteKey, segments }: { siteKey: string; segments: string[] }) {
  const page = getPage(siteKey, segments);
  if (!page) notFound();
  return (
    <div className={page.reading ? "reading" : undefined}>
      {page.status === "draft" && (
        <p className="draft-banner">Draft content: not approved for launch yet.</p>
      )}
      <Blocks
        blocks={page.status === "draft" ? page.blocks : page.blocks.filter((b) => b.type !== "outline")}
        site={siteKey}
      />
    </div>
  );
}
