import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: [
                "/api/",
                "/admin/",
                "/login/",
                "/register/",
            ],
        },

        sitemap:
            "https://ysuuniten.com/sitemap.xml",

        host:
            "https://ysuuniten.com",
    };
}