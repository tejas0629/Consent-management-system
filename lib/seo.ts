import type { Metadata } from "next";

/** Public origin used for canonical and OpenGraph URLs. Change here if the feature moves. */
export const SITE_URL = "https://www.bandiztechnoz.com";
const SITE_NAME = "Bandiz Technoz";

/** Per-page metadata: title, description, canonical URL and a 1200×630 OpenGraph image from /public/og. */
export function pageMetadata({ title, description, path, og }: { title: string; description: string; path: string; og: string }): Metadata {
  const image = { url: `/og/${og}.png`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, locale: "en_IN", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
