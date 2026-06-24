import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();

    return [
        {
            url: "https://ysuuniten.com",
            lastModified: now,
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: "https://ysuuniten.com/about",
            lastModified: now,
            changeFrequency: "monthly",
            priority: 0.9,
        },
        {
            url: "https://ysuuniten.com/events",
            lastModified: now,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: "https://ysuuniten.com/announcements",
            lastModified: now,
            changeFrequency: "daily",
            priority: 0.9,
        },
        {
            url: "https://ysuuniten.com/leaders",
            lastModified: now,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: "https://ysuuniten.com/contact",
            lastModified: now,
            changeFrequency: "yearly",
            priority: 0.8,
        },
    ];
}