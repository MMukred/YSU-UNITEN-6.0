import type { Announcement } from "@/types/announcement";

const announcements: Announcement[] = [
    {
        id: "committee-registration-2026",

        slug: "committee-registration-2026",

        title:
            "فتح باب التسجيل للجان الاتحاد",

        summary:
            "يسر اتحاد الطلبة اليمنيين الإعلان عن فتح باب التسجيل للجان المختلفة للعام الجديد.",

        content:
            "يسر اتحاد الطلبة اليمنيين الإعلان عن فتح باب التسجيل للجان المختلفة للعام الجديد. ندعو جميع الطلبة الراغبين بالمشاركة في الأنشطة الطلابية والتطوعية إلى التقديم عبر المنصة الرسمية.",

        publishedAt:
            "2026-09-10",

        isPinned: true,

        isPublished: true,

        tags: [
            "لجان",
            "تسجيل",
            "اتحاد",
        ],

        seoTitle:
            "فتح باب التسجيل للجان الاتحاد",

        seoDescription:
            "إعلان رسمي عن بدء التسجيل في لجان اتحاد الطلبة اليمنيين بجامعة يونيتن.",
    },

    {
        id: "election-results-2026",

        slug: "election-results-2026",

        title:
            "إعلان نتائج انتخابات الاتحاد",

        summary:
            "تم اعتماد النتائج النهائية لانتخابات الهيئة الإدارية الجديدة.",

        content:
            "تم اعتماد النتائج النهائية لانتخابات الهيئة الإدارية الجديدة لاتحاد الطلبة اليمنيين بجامعة يونيتن.",

        publishedAt:
            "2026-08-25",

        isPinned: false,

        isPublished: true,

        tags: [
            "انتخابات",
            "إدارة",
        ],
    },

    {
        id: "website-launch-2026",

        slug: "website-launch-2026",

        title:
            "إطلاق الموقع الرسمي الجديد",

        summary:
            "يسعدنا إطلاق النسخة الجديدة من موقع اتحاد الطلبة اليمنيين.",

        content:
            "تم إطلاق النسخة الجديدة من الموقع الرسمي للاتحاد مع تحسينات كبيرة في الأداء وتجربة المستخدم.",

        publishedAt:
            "2026-08-15",

        isPinned: false,

        isPublished: true,

        tags: [
            "موقع",
            "تقنية",
        ],
    },

    {
        id: "student-forum-2026",

        slug: "student-forum-2026",

        title:
            "إعلان موعد الملتقى الطلابي",

        summary:
            "سيقام الملتقى الطلابي السنوي خلال الفصل القادم بإذن الله.",

        content:
            "يسر الاتحاد الإعلان عن موعد الملتقى الطلابي السنوي الذي سيجمع الطلبة اليمنيين في جامعة يونيتن.",

        publishedAt:
            "2026-08-01",

        isPinned: false,

        isPublished: true,

        tags: [
            "ملتقى",
            "طلاب",
        ],
    },
];

export function getAnnouncements(): Announcement[] {
    return announcements.filter(
        (announcement) =>
            announcement.isPublished
    );
}

export function getFeaturedAnnouncement():
    | Announcement
    | undefined {
    return announcements.find(
        (announcement) =>
            announcement.isPinned
    );
}

export function getAnnouncementById(
    id: string
): Announcement | undefined {
    return announcements.find(
        (announcement) =>
            announcement.id === id ||
            announcement.slug === id
    );
}