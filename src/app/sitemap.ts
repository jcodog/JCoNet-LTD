import type { MetadataRoute } from "next";

import { site } from "@/lib/site";
import { policyLinks } from "@/lib/policies";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/policies", ...policyLinks.map(({ href }) => href)].map(path => ({ url: `${site.url}${path}` }));
}
