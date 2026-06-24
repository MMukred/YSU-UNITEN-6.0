import Link from "next/link";
import { CalendarDays, MapPin, ArrowLeft } from "lucide-react";

import { events } from "@/data/events";
import { Button } from "@/components/ui/button";

export function EventsPreview() {
    const featuredEvents = events
        .filter(
            (event) =>
                event.isPublished
        )
        .slice(0, 3);

    return (
        <section className="bg-background py-24">
            <div className="container-width px-6">
                <div className="mb-12 text-center">
                    <h2 className="text-4xl font-bold">
                        الفعاليات القادمة
                    </h2>

                    <p className="mt-4 text-muted-foreground">
                        أحدث الأنشطة والفعاليات
                        التي ينظمها الاتحاد
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {featuredEvents.map(
                        (event) => (
                            <Link
                                key={event.id}
                                href={`/events/${event.slug}`}
                                className="
                  group
                  rounded-3xl
                  border
                  bg-card
                  p-6
                  transition-all
                  hover:-translate-y-2
                  hover:shadow-2xl
                "
                            >
                                <div
                                    className="
                    mb-4
                    inline-flex
                    rounded-full
                    bg-[#C9A227]/10
                    px-3
                    py-1
                    text-xs
                    font-medium
                    text-[#C9A227]
                  "
                                >
                                    فعالية
                                </div>

                                <h3
                                    className="
                    mb-4
                    text-xl
                    font-semibold
                    transition-colors
                    group-hover:text-[#C9A227]
                  "
                                >
                                    {event.title}
                                </h3>

                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <CalendarDays className="h-4 w-4" />
                                    {event.startDate}
                                </div>

                                <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                                    <MapPin className="h-4 w-4" />
                                    {event.location}
                                </div>

                                <div
                                    className="
                    mt-5
                    text-sm
                    text-muted-foreground
                    line-clamp-3
                  "
                                >
                                    {
                                        event.shortDescription
                                    }
                                </div>
                            </Link>
                        )
                    )}
                </div>

                <div className="mt-12 text-center">
                    <Button asChild>
                        <Link href="/events">
                            جميع الفعاليات
                            <ArrowLeft className="mr-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}