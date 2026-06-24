import type { SearchItem } from "@/types/search";

export const searchIndex: SearchItem[] = [
    {
        id: "home",
        type: "page",
        title: "الرئيسية",
        description: "الصفحة الرئيسية للاتحاد",
        href: "/",
        priority: 100,
        keywords: ["home", "main", "الرئيسية"],
    },

    {
        id: "about",
        type: "page",
        title: "من نحن",
        description: "تعرف على الاتحاد",
        href: "/about",
        priority: 90,
        keywords: ["about", "union", "about us"],
    },

    {
        id: "events",
        type: "page",
        title: "الفعاليات",
        description: "جميع فعاليات الاتحاد",
        href: "/events",
        priority: 95,
        keywords: ["events", "activities"],
    },

    {
        id: "announcements",
        type: "page",
        title: "الإعلانات",
        description: "آخر الإعلانات",
        href: "/announcements",
        priority: 90,
        keywords: ["news", "announcements"],
    },

    {
        id: "leaders",
        type: "page",
        title: "القيادات",
        description: "اللجنة الإدارية",
        href: "/leaders",
        priority: 80,
        keywords: ["committee", "leadership"],
    },

    {
        id: "contact",
        type: "page",
        title: "تواصل معنا",
        description: "اتصل بالاتحاد",
        href: "/contact",
        priority: 70,
        keywords: ["contact", "support"],
    },
];