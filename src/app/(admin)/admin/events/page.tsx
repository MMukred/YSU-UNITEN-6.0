import { getEvents } from "@/lib/events/event-service";
import { EventCard } from "@/components/admin/events/event-card";

export default async function EventsPage() {
    const events =
        await getEvents();

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">
                        Events
                    </h1>

                    <p className="text-muted-foreground">
                        Manage all YSU events.
                    </p>
                </div>
            </div>

            <div className="grid gap-4">
                {events.length === 0 ? (
                    <div className="rounded-3xl border p-10 text-center text-muted-foreground">
                        No events found.
                    </div>
                ) : (
                    events.map(
                        (event) => (
                            <EventCard
                                key={
                                    event.id
                                }
                                event={
                                    event
                                }
                            />
                        )
                    )
                )}
            </div>
        </div>
    );
}