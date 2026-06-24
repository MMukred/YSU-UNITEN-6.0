import { notFound } from "next/navigation";

import { EventForm } from "@/components/admin/events/event-form";

import {
    getEventById,
    getEventCategories,
} from "@/lib/events/event-service";

interface EditEventPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditEventPage({
                                                params,
                                            }: EditEventPageProps) {
    const { id } =
        await params;

    const [
        event,
        categories,
    ] = await Promise.all([
        getEventById(id).catch(
            () => null
        ),

        getEventCategories(),
    ]);

    if (!event) {
        notFound();
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">
                    Edit Event
                </h1>

                <p className="text-muted-foreground">
                    Update event details.
                </p>
            </div>

            <EventForm
                mode="edit"
                event={event}
                categories={categories}
            />
        </div>
    );
}