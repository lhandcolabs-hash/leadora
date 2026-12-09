import type { Metadata } from "next";

export const origin = "https://leadora.lhandcolabs.com";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "LEADORA",
      title,
      description,
      url: path,
      images: [
        {
          url: "/social.png",
          width: 1200,
          height: 630,
          alt: "LEADORA. Discover. Qualify. Connect. Grow.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/social.png"],
    },
  };
}
