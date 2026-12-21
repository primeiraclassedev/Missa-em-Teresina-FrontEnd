import { SITE_URL } from "@/config/site";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/dashboard/", "/login/", "/logout/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
