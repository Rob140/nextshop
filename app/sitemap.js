import { DEPARTMENTS } from "@/lib/dummyjson";

export default function sitemap() {
  const baseUrl = "https://nextshop-portfolio.vercel.app";
  const entries = [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/shop`, lastModified: new Date() },
    { url: `${baseUrl}/cart`, lastModified: new Date() },
  ];

  for (const dept of DEPARTMENTS) {
    entries.push({
      url: `${baseUrl}/shop/${dept.slug}`,
      lastModified: new Date(),
    });
    for (const cat of dept.categories) {
      entries.push({
        url: `${baseUrl}/shop/${dept.slug}/${cat}`,
        lastModified: new Date(),
      });
    }
  }

  return entries;
}
