import Link from "next/link";

import {
    Calendar,
    MapPin,
    Star,
} from "lucide-react";

interface EventCardProps {
    event: {
        id: string;
        title: string;
        location: string | null;
        status: string;
        featured: boolean;
        event_start: string | null;
    };
}

export function EventCard({
                              event,
                          }: EventCardProps) {
    return (
        <div className="group rounded-3xl border bg-card p-5 transition-all hover:shadow-lg">
            <div className="flex items-start justify-between">
                <div>
                    <h3 className="text-lg font-semibold">
                        {event.title}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {event.location ??
                                "No location"}
                        </div>

                        <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {event.event_start
                                ? new Date(
                                    event.event_start
                                ).toLocaleDateString()
                                : "--"}
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    {event.featured && (
                        <div className="flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-1 text-xs text-amber-500">
                            <Star className="h-3 w-3" />
                            Featured
                        </div>
                    )}

                    <div className="rounded-full border px-2 py-1 text-xs">
                        {event.status}
                    </div>
                </div>
            </div>

            <div className="mt-5 flex justify-end">
                <Link
                    href={`/admin/events/${event.id}`}
                    className="text-sm font-medium text-primary"
                >
                    Manage →
                </Link>
            </div>
        </div>
    );
}