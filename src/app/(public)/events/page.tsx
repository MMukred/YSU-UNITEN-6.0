import type { Metadata } from "next";
import Link from "next/link";
import {
    CalendarDays,
    MapPin,
    ArrowLeft,
} from "lucide-react";

import { events } from "@/data/events";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
    title: "الفعاليات",
    description:
        "استكشف جميع فعاليات وأنشطة اتحاد الطلبة اليمنيين في جامعة UNITEN.",
};

export default function EventsPage() {
    const featuredEvent =
        events.find(
            (event) =>
                event.isFeatured
        ) ?? events[0];

    return (
        <>
            <BreadcrumbJsonLd
                items={[
                    {
                        name: "الرئيسية",
                        url: "https://ysuuniten.com",
                    },
                    {
                        name: "الفعاليات",
                        url: "https://ysuuniten.com/events",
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
                            فعاليات الاتحاد
                        </span>

                        <h1 className="mt-8 text-5xl font-bold text-white md:text-7xl">
                            الفعاليات والأنشطة
                        </h1>

                        <p className="mx-auto mt-8 max-w-3xl text-lg text-white/80">
                            اكتشف الفعاليات القادمة والمبادرات
                            التي ينظمها اتحاد الطلبة اليمنيين
                            في جامعة UNITEN.
                        </p>
                    </div>
                </section>

                {featuredEvent && (
                    <section className="py-20">
                        <div className="container-width px-6">
                            <div className="overflow-hidden rounded-3xl border bg-card">
                                <div className="h-64 bg-gradient-to-r from-[#0F2747] to-[#C9A227]" />

                                <div className="p-8">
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
                                        فعالية مميزة
                                    </span>

                                    <h2 className="mt-6 text-3xl font-bold">
                                        {featuredEvent.title}
                                    </h2>

                                    <p className="mt-4 text-muted-foreground">
                                        {
                                            featuredEvent.description
                                        }
                                    </p>

                                    <div
                                        className="
                                            mt-6
                                            flex
                                            flex-wrap
                                            gap-6
                                            text-sm
                                            text-muted-foreground
                                        "
                                    >
                                        <div className="flex items-center gap-2">
                                            <CalendarDays className="h-4 w-4" />
                                            {
                                                featuredEvent.startDate
                                            }
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <MapPin className="h-4 w-4" />
                                            {
                                                featuredEvent.location
                                            }
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                <section className="pb-24">
                    <div className="container-width px-6">
                        <div className="mb-10">
                            <h2 className="text-3xl font-bold">
                                جميع الفعاليات
                            </h2>
                        </div>

                        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                            {events.map(
                                (event) => (
                                    <article
                                        key={
                                            event.id
                                        }
                                        className="
                                            rounded-3xl
                                            border
                                            bg-card
                                            transition-all
                                            hover:-translate-y-2
                                            hover:shadow-2xl
                                        "
                                    >
                                        <div className="h-48 rounded-t-3xl bg-gradient-to-br from-[#0F2747] to-[#163965]" />

                                        <div className="p-6">
                                            <h3 className="text-xl font-bold">
                                                {
                                                    event.title
                                                }
                                            </h3>

                                            <p
                                                className="
                                                    mt-4
                                                    text-sm
                                                    leading-7
                                                    text-muted-foreground
                                                "
                                            >
                                                {
                                                    event.shortDescription
                                                }
                                            </p>

                                            <div
                                                className="
                                                    mt-6
                                                    space-y-2
                                                    text-sm
                                                    text-muted-foreground
                                                "
                                            >
                                                <div className="flex items-center gap-2">
                                                    <CalendarDays className="h-4 w-4" />
                                                    {
                                                        event.startDate
                                                    }
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    <MapPin className="h-4 w-4" />
                                                    {
                                                        event.location
                                                    }
                                                </div>
                                            </div>

                                            <Button
                                                asChild
                                                variant="link"
                                                className="mt-4 px-0 text-[#C9A227]"
                                            >
                                                <Link
                                                    href={`/events/${event.slug}`}
                                                >
                                                    عرض التفاصيل
                                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                                </Link>
                                            </Button>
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