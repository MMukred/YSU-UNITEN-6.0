import type { Event } from "@/types/event";

const events: Event[] = [
    {
        id: "orientation-2026",

        slug: "orientation-2026",

        title:
            "اللقاء التعريفي للطلبة الجدد",

        description:
            "فعالية ترحيبية للتعريف بالجامعة والاتحاد والخدمات المقدمة للطلبة اليمنيين.",

        shortDescription:
            "فعالية تعريفية للطلبة الجدد.",

        imageUrl:
            "/images/events/orientation.jpg",

        location:
            "UNITEN Putrajaya",

        startDate:
            "2026-09-15T18:00:00",

        endDate:
            "2026-09-15T21:00:00",

        isFeatured: true,

        isPublished: true,

        tags: [
            "طلاب جدد",
            "تعريف",
            "UNITEN",
        ],

        seoTitle:
            "اللقاء التعريفي للطلبة الجدد",

        seoDescription:
            "فعالية تعريفية للطلبة اليمنيين الجدد في جامعة يونيتن.",
    },

    {
        id: "student-forum-2026",

        slug: "student-forum-2026",

        title:
            "الملتقى الطلابي اليمني",

        description:
            "لقاء يجمع الطلبة اليمنيين لتعزيز التواصل وبناء العلاقات.",

        shortDescription:
            "ملتقى طلابي سنوي.",

        imageUrl:
            "/images/events/forum.jpg",

        location:
            "Kajang",

        startDate:
            "2026-10-22T18:00:00",

        endDate:
            "2026-10-22T22:00:00",

        isFeatured: false,

        isPublished: true,

        tags: [
            "طلاب",
            "مجتمع",
        ],
    },

    {
        id: "leadership-workshop-2026",

        slug: "leadership-workshop-2026",

        title:
            "ورشة المهارات القيادية",

        description:
            "برنامج تدريبي لتطوير المهارات القيادية والإدارية لدى الطلبة.",

        shortDescription:
            "تطوير المهارات القيادية.",

        imageUrl:
            "/images/events/leadership.jpg",

        location:
            "UNITEN",

        startDate:
            "2026-11-05T09:00:00",

        endDate:
            "2026-11-05T17:00:00",

        isFeatured: false,

        isPublished: true,

        tags: [
            "قيادة",
            "تدريب",
        ],
    },

    {
        id: "yemeni-cultural-night-2026",

        slug: "yemeni-cultural-night-2026",

        title:
            "الأمسية الثقافية اليمنية",

        description:
            "فعالية ثقافية للتعريف بالهوية والتراث اليمني داخل الجامعة.",

        shortDescription:
            "فعالية ثقافية يمنية.",

        imageUrl:
            "/images/events/cultural-night.jpg",

        location:
            "UNITEN Hall",

        startDate:
            "2026-11-18T18:00:00",

        endDate:
            "2026-11-18T23:00:00",

        isFeatured: false,

        isPublished: true,

        tags: [
            "ثقافة",
            "اليمن",
        ],
    },
];

export function getEvents(): Event[] {
    return events.filter(
        (event) => event.isPublished
    );
}

export function getFeaturedEvent():
    | Event
    | undefined {
    return events.find(
        (event) => event.isFeatured
    );
}

export function getEventById(
    id: string
): Event | undefined {
    return events.find(
        (event) =>
            event.id === id ||
            event.slug === id
    );
}