export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://nextshop-portfolio.vercel.app/sitemap.xml",
  };
}
