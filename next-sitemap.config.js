/** @type {import('next-sitemap').IConfig} */
const config = {
    siteUrl: process.env.SITE_URL || "https://physioreach.pk",
    generateRobotsTxt: true,
    sitemapSize: 7000,
    changefreq: "weekly",
    priority: 0.7,
    exclude: ["/admin", "/api/*"],
    robotsTxtOptions: {
        additionalSitemaps: [],
        policies: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/admin", "/api/"],
            },
        ],
    },
    transform: async (config, path) => {
        const priorityMap = {
            "/": 1.0,
            "/book": 0.9,
            "/services": 0.8,
            "/reviews": 0.7,
            "/blog": 0.7,
            "/join": 0.6,
        };

        return {
            loc: path,
            changefreq: config.changefreq,
            priority: priorityMap[path] || config.priority,
            lastmod: new Date().toISOString(),
        };
    },
};

module.exports = config;
