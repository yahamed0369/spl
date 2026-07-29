/** @type {import('next-sitemap').IConfig} */

module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL,

  generateRobotsTxt: true,

  sitemapSize: 5000,

  changefreq: "weekly",

  priority: 0.7,

  autoLastmod: true,

  exclude: ["/admin/*", "/dashboard/*", "/signin", "/api/*", "/404", "/500"],

  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: "*",
        disallow: ["/admin", "/dashboard", "/signin", "/api"],
      },
    ],
  },

  transform: async (config, path) => {
    let priority = 0.7;
    let changefreq = "weekly";

    if (path === "/") {
      priority = 1.0;
      changefreq = "daily";
    }

    if (path.startsWith("/products")) {
      priority = 0.9;
    }

    if (path.startsWith("/services")) {
      priority = 0.9;
    }

    if (path.startsWith("/blog")) {
      priority = 0.8;
    }

    if (path.startsWith("/categories")) {
      priority = 0.8;
    }

    return {
      loc: path,
      changefreq,
      priority,
      lastmod: new Date().toISOString(),
    };
  },
};
