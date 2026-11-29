import type { MetadataRoute } from "next"

const BASE_URL = "https://www.eppingcarbuyer.com"

// No lastModified: a date that is always "now" is ignored by Google, and wrong dates hurt trust in the sitemap.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Array<[path: string, priority: number]> = [
    ["/", 1.0],
    ["/market-and-sell", 0.8],
    ["/contact", 0.6],
    ["/newsletter", 0.5],
  ]

  return pages.map(([path, priority]) => ({ url: `${BASE_URL}${path}`, priority }))
}
