import type { Metadata } from "next";
import Link from "next/link";

import {
    Megaphone,
    Pin,
    ArrowLeft,
} from "lucide-react";

import { announcements } from "@/data/announcements";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
    title: "الإعلانات",
    description:
        "تابع آخر الأخبار والإعلانات الرسمية الصادرة عن اتحاد الطلبة اليمنيين في جامعة UNITEN.",
};

export default function AnnouncementsPage() {
    const featuredAnnouncement =
        announcements.find(
            (announcement) =>
                announcement.isPinned
        ) ?? announcements[0];

    return (
        <>
            <BreadcrumbJsonLd
                items={[
                    {
                        name: "الرئيسية",
                        url: "https://ysuuniten.com",
                    },
                    {
                        name: "الإعلانات",
                        url: "https://ysuuniten.com/announcements",
                    },
                ]}
            />

            <main>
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
                            الإعلانات الرسمية
                        </span>

                        <h1 className="mt-8 text-5xl font-bold text-white md:text-7xl">
                            الإعلانات والأخبار
                        </h1>

                        <p className="mx-auto mt-8 max-w-3xl text-lg text-white/80">
                            تابع آخر الأخبار والإعلانات الرسمية
                            الصادرة عن اتحاد الطلبة اليمنيين.
                        </p>
                    </div>
                </section>

                {featuredAnnouncement && (
                    <section className="py-20">
                        <div className="container-width px-6">
                            <div className="rounded-3xl border bg-card p-10">
                                <span
                                    className="
                                        rounded-full
                                        bg-[#C9A227]/10
                                        px-4
                                        py-2
                                        text-sm
                                        text-[#C9A227]
                                    "
                                >
                                    إعلان مميز
                                </span>

                                <h2 className="mt-6 text-3xl font-bold">
                                    {
                                        featuredAnnouncement.title
                                    }
                                </h2>

                                <p className="mt-4 text-muted-foreground">
                                    {
                                        featuredAnnouncement.summary
                                    }
                                </p>

                                <p className="mt-6 text-sm text-muted-foreground">
                                    {
                                        featuredAnnouncement.publishedAt
                                    }
                                </p>

                                <Button
                                    asChild
                                    variant="link"
                                    className="mt-4 px-0 text-[#C9A227]"
                                >
                                    <Link
                                        href={`/announcements/${featuredAnnouncement.slug}`}
                                    >
                                        قراءة الإعلان
                                        <ArrowLeft className="mr-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </section>
                )}

                <section className="pb-24">
                    <div className="container-width px-6">
                        <div className="mb-10">
                            <h2 className="text-3xl font-bold">
                                جميع الإعلانات
                            </h2>
                        </div>

                        <div className="space-y-5">
                            {announcements.map(
                                (
                                    announcement
                                ) => (
                                    <article
                                        key={
                                            announcement.id
                                        }
                                        className="
                                            flex
                                            items-center
                                            justify-between
                                            rounded-3xl
                                            border
                                            bg-card
                                            p-6
                                            transition-all
                                            hover:shadow-xl
                                        "
                                    >
                                        <div className="flex items-center gap-4">
                                            <div
                                                className="
                                                    rounded-2xl
                                                    bg-[#C9A227]/10
                                                    p-4
                                                "
                                            >
                                                <Megaphone
                                                    className="
                                                        h-5
                                                        w-5
                                                        text-[#C9A227]
                                                    "
                                                />
                                            </div>

                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <h3 className="font-bold">
                                                        {
                                                            announcement.title
                                                        }
                                                    </h3>

                                                    {announcement.isPinned && (
                                                        <Pin className="h-3.5 w-3.5 text-[#C9A227]" />
                                                    )}
                                                </div>

                                                <p className="mt-2 text-sm text-muted-foreground">
                                                    {
                                                        announcement.summary
                                                    }
                                                </p>

                                                <p className="mt-2 text-xs text-muted-foreground">
                                                    {
                                                        announcement.publishedAt
                                                    }
                                                </p>
                                            </div>
                                        </div>

                                        <Button
                                            asChild
                                            variant="link"
                                            className="text-[#C9A227]"
                                        >
                                            <Link
                                                href={`/announcements/${announcement.slug}`}
                                            >
                                                عرض
                                            </Link>
                                        </Button>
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