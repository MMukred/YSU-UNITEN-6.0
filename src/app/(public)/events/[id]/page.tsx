import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
    CalendarDays,
    MapPin,
} from "lucide-react";
import { EventJsonLd } from "@/components/seo/event-json-ld";
import { events } from "@/data/events";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

interface EventDetailPageProps {
    params: Promise<{
        id: string;
    }>;
}

export async function generateMetadata({
                                           params,
                                       }: EventDetailPageProps): Promise<Metadata> {
    const { id } = await params;

    const event = events.find(
        (item) => item.slug === id
    );

    if (!event) {
        return {
            title: "الفعالية غير موجودة",
        };
    }

    return {
        title: event.title,
        description:
        event.shortDescription,
    };
}

export default async function EventDetailPage({
                                                  params,
                                              }: EventDetailPageProps) {
    const { id } = await params;

    const event = events.find(
        (item) => item.slug === id
    );

    if (!event) {
        notFound();
    }

    return (
        <>
            <EventJsonLd event={event} />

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
                    {
                        name: event.title,
                        url: `https://ysuuniten.com/events/${event.slug}`,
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
                    <div className="container-width px-6">
                        <span className="glass rounded-full px-5 py-2 text-sm text-white">
                            فعالية
                        </span>

                        <h1 className="mt-8 text-5xl font-bold text-white md:text-7xl">
                            {event.title}
                        </h1>

                        <div className="mt-8 flex flex-wrap gap-6 text-white/80">
                            <div className="flex items-center gap-2">
                                <CalendarDays className="h-4 w-4" />
                                {event.startDate}
                            </div>

                            <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4" />
                                {event.location}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-12">
                    <div className="container-width px-6">
                        <div className="h-[500px] rounded-3xl bg-gradient-to-br from-[#0F2747] to-[#163965]" />
                    </div>
                </section>

                <section className="pb-24">
                    <div className="container-width max-w-4xl px-6">
                        <h2 className="mb-6 text-3xl font-bold">
                            عن الفعالية
                        </h2>

                        <p className="leading-9 text-muted-foreground">
                            {event.description}
                        </p>

                        <div className="mt-10 flex flex-wrap gap-3">
                            {event.tags.map(
                                (tag) => (
                                    <span
                                        key={tag}
                                        className="
                                            rounded-full
                                            bg-[#C9A227]/10
                                            px-3
                                            py-1
                                            text-sm
                                            text-[#C9A227]
                                        "
                                    >
                                        {tag}
                                    </span>
                                )
                            )}
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}