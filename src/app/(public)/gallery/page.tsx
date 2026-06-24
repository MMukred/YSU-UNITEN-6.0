import type { Metadata } from "next";
import {
    Camera,
    Images,
    CalendarDays,
} from "lucide-react";

import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

export const metadata: Metadata = {
    title: "معرض الصور",
    description:
        "استعرض صور فعاليات وأنشطة اتحاد الطلبة اليمنيين في جامعة UNITEN.",
};

const albums = [
    {
        id: 1,
        title: "الملتقى الطلابي اليمني",
        date: "2026",
        images: 48,
    },
    {
        id: 2,
        title: "اللقاء التعريفي للطلبة الجدد",
        date: "2026",
        images: 36,
    },
    {
        id: 3,
        title: "الأمسية الثقافية اليمنية",
        date: "2026",
        images: 52,
    },
    {
        id: 4,
        title: "ورشة المهارات القيادية",
        date: "2026",
        images: 24,
    },
    {
        id: 5,
        title: "البطولة الرياضية",
        date: "2026",
        images: 67,
    },
    {
        id: 6,
        title: "أنشطة الاتحاد",
        date: "2026",
        images: 91,
    },
];

export default function GalleryPage() {
    return (
        <>
            <BreadcrumbJsonLd
                items={[
                    {
                        name: "الرئيسية",
                        url: "https://ysuuniten.com",
                    },
                    {
                        name: "معرض الصور",
                        url: "https://ysuuniten.com/gallery",
                    },
                ]}
            />

            <main>
                {/* Hero */}

                <section
                    className="
                        relative
                        overflow-hidden
                        bg-gradient-to-b
                        from-[#0F2747]
                        via-[#12305A]
                        to-[#07111F]
                        py-28
                    "
                >
                    <div className="container-width px-6 text-center">
                        <span className="glass rounded-full px-5 py-2 text-sm text-white">
                            معرض الصور
                        </span>

                        <h1 className="mt-8 text-5xl font-bold text-white md:text-7xl">
                            ذكريات وأنشطة الاتحاد
                        </h1>

                        <p
                            className="
                                mx-auto
                                mt-8
                                max-w-3xl
                                text-lg
                                text-white/80
                            "
                        >
                            استعرض أبرز اللحظات والفعاليات
                            التي نظمها اتحاد الطلبة اليمنيين
                            في جامعة UNITEN.
                        </p>
                    </div>
                </section>

                {/* Stats */}

                <section className="py-16">
                    <div className="container-width px-6">
                        <div className="grid gap-6 md:grid-cols-3">
                            <div
                                className="
                                    rounded-3xl
                                    border
                                    bg-card
                                    p-8
                                    text-center
                                "
                            >
                                <Images className="mx-auto h-8 w-8 text-[#C9A227]" />

                                <div className="mt-4 text-4xl font-bold">
                                    300+
                                </div>

                                <p className="mt-2 text-muted-foreground">
                                    صورة
                                </p>
                            </div>

                            <div
                                className="
                                    rounded-3xl
                                    border
                                    bg-card
                                    p-8
                                    text-center
                                "
                            >
                                <Camera className="mx-auto h-8 w-8 text-[#C9A227]" />

                                <div className="mt-4 text-4xl font-bold">
                                    12
                                </div>

                                <p className="mt-2 text-muted-foreground">
                                    ألبوم
                                </p>
                            </div>

                            <div
                                className="
                                    rounded-3xl
                                    border
                                    bg-card
                                    p-8
                                    text-center
                                "
                            >
                                <CalendarDays className="mx-auto h-8 w-8 text-[#C9A227]" />

                                <div className="mt-4 text-4xl font-bold">
                                    20+
                                </div>

                                <p className="mt-2 text-muted-foreground">
                                    فعالية
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Albums */}

                <section className="pb-24">
                    <div className="container-width px-6">
                        <div className="mb-12">
                            <h2 className="text-4xl font-bold">
                                الألبومات
                            </h2>

                            <p className="mt-4 text-muted-foreground">
                                سيتم لاحقاً ربط هذه الصفحة
                                بمعرض صور ديناميكي من
                                Supabase Storage.
                            </p>
                        </div>

                        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                            {albums.map(
                                (album) => (
                                    <article
                                        key={album.id}
                                        className="
                                            overflow-hidden
                                            rounded-3xl
                                            border
                                            bg-card
                                            transition-all
                                            hover:-translate-y-1
                                            hover:shadow-xl
                                        "
                                    >
                                        <div
                                            className="
                                                h-56
                                                bg-gradient-to-br
                                                from-[#0F2747]
                                                to-[#163965]
                                            "
                                        />

                                        <div className="p-6">
                                            <h3 className="text-xl font-bold">
                                                {album.title}
                                            </h3>

                                            <div
                                                className="
                                                    mt-4
                                                    flex
                                                    items-center
                                                    justify-between
                                                    text-sm
                                                    text-muted-foreground
                                                "
                                            >
                                                <span>
                                                    {
                                                        album.images
                                                    }{" "}
                                                    صورة
                                                </span>

                                                <span>
                                                    {
                                                        album.date
                                                    }
                                                </span>
                                            </div>
                                        </div>
                                    </article>
                                )
                            )}
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}