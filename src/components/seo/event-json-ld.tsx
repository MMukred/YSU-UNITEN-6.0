import type { Event } from "@/types/event";

interface EventJsonLdProps {
    event: Event;
}

export function EventJsonLd({
                                event,
                            }: EventJsonLdProps) {
    const jsonLd = {
        "@context":
            "https://schema.org",

        "@type":
            "Event",

        name:
        event.title,

        description:
        event.description,

        startDate:
        event.startDate,

        endDate:
        event.endDate,

        eventAttendanceMode:
            "https://schema.org/OfflineEventAttendanceMode",

        eventStatus:
            "https://schema.org/EventScheduled",

        location: {
            "@type":
                "Place",

            name:
            event.location,
        },

        organizer: {
            "@type":
                "Organization",

            name:
                "YSU UNITEN",

            url:
                "https://ysuuniten.com",
        },
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html:
                    JSON.stringify(
                        jsonLd
                    ),
            }}
        />
    );
}