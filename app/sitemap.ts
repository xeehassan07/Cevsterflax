import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

const base = site.url.replace(/\/$/, "");

const routes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/product", priority: 0.8 },
  { path: "/offer", priority: 0.8 },
  { path: "/cevsterflax-review-scam-legit", priority: 0.7 },
  { path: "/register", priority: 0.8 },
  { path: "/contact", priority: 0.6 },
  { path: "/faq", priority: 0.6 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority,
  }));
}
