import type { Announcement } from "@/types/announcement";

export const announcements: Announcement[] = [
    {
        id: "welcome-2026",

        slug: "welcome-2026",

        title:
            "مرحباً بطلاب UNITEN الجدد",

        summary:
            "يرحب اتحاد الطلبة اليمنيين بجميع الطلبة المستجدين.",

        content:
            "يسر اتحاد الطلبة اليمنيين في UNITEN أن يرحب بجميع الطلبة المستجدين ويتمنى لهم رحلة أكاديمية ناجحة.",

        publishedAt:
            "2026-01-01",

        isPinned: true,

        isPublished: true,

        tags: [
            "طلاب جدد",
            "إعلان",
        ],
    },

    {
        id: "committee-registration-2026",

        slug: "committee-registration-2026",

        title:
            "فتح باب الترشح للجنة الإدارية",

        summary:
            "يعلن الاتحاد عن فتح باب الترشح للجنة الإدارية للعام القادم.",

        content:
            "ندعو جميع الطلبة الراغبين بالمشاركة في العمل الطلابي والتطوعي إلى التقدم للترشح للجنة الإدارية للاتحاد.",

        publishedAt:
            "2026-02-15",

        isPinned: true,

        isPublished: true,

        tags: [
            "انتخابات",
            "لجنة إدارية",
            "قيادات",
        ],
    },

    {
        id: "ramadan-iftar-registration",

        slug: "ramadan-iftar-registration",

        title:
            "التسجيل لإفطار رمضان السنوي",

        summary:
            "بدأ التسجيل للمشاركة في إفطار رمضان السنوي.",

        content:
            "يسر الاتحاد دعوة جميع الطلبة اليمنيين للمشاركة في الإفطار الجماعي السنوي خلال شهر رمضان المبارك.",

        publishedAt:
            "2026-03-01",

        isPinned: false,

        isPublished: true,

        tags: [
            "رمضان",
            "إفطار",
            "فعاليات",
        ],
    },
];