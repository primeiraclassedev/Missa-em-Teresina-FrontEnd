export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/dashboard/", "/login/", "/logout/"],
      },
    ],
    sitemap: "https://missaemteresina.com.br/sitemap.xml",
  };
}
