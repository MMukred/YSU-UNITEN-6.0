import Link from "next/link";
import { notFound } from "next/navigation";

import {
    Calendar,
    MapPin,
    Users,
    Star,
    ArrowLeft,
    Pencil,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import {
    getEventById,
} from "@/lib/events/event-service";

interface EventPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function EventPage({
                                            params,
                                        }: EventPageProps) {
    const { id } =
        await params;

    let event;

    try {
        event =
            await getEventById(
                id
            );
    } catch {
        notFound();
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <Link
                        href="/admin/events"
                        className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Events
                    </Link>

                    <div className="flex items-center gap-3">
                        <h1 className="text-4xl font-black">
                            {event.title}
                        </h1>

                        {event.featured && (
                            <div className="flex items-center gap-1 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-500">
                                <Star className="h-3 w-3" />
                                Featured
                            </div>
                        )}
                    </div>

                    <p className="mt-2 text-muted-foreground">
                        {event.slug}
                    </p>
                </div>

                <Button asChild>
                    <Link
                        href={`/admin/events/${event.id}/edit`}
                    >
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit Event
                    </Link>
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-4">
                <Card>
                    <CardContent className="p-6">
                        <Calendar className="mb-3 h-5 w-5 text-primary" />

                        <p className="text-sm text-muted-foreground">
                            Event Start
                        </p>

                        <p className="mt-1 font-semibold">
                            {event.event_start
                                ? new Date(
                                    event.event_start
                                ).toLocaleString()
                                : "--"}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6">
                        <MapPin className="mb-3 h-5 w-5 text-primary" />

                        <p className="text-sm text-muted-foreground">
                            Location
                        </p>

                        <p className="mt-1 font-semibold">
                            {event.location ??
                                "--"}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6">
                        <Users className="mb-3 h-5 w-5 text-primary" />

                        <p className="text-sm text-muted-foreground">
                            Capacity
                        </p>

                        <p className="mt-1 font-semibold">
                            {event.capacity ??
                                "--"}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6">
                        <p className="text-sm text-muted-foreground">
                            Status
                        </p>

                        <div className="mt-2 inline-flex rounded-full border px-3 py-1 text-sm font-medium">
                            {event.status}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>
                            Event Details
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-6">
                        <div>
                            <h3 className="mb-2 font-semibold">
                                Excerpt
                            </h3>

                            <p className="text-muted-foreground">
                                {event.excerpt ||
                                    "--"}
                            </p>
                        </div>

                        <div>
                            <h3 className="mb-2 font-semibold">
                                Description
                            </h3>

                            <div className="whitespace-pre-wrap text-muted-foreground">
                                {event.description ||
                                    "--"}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>
                            Configuration
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-4">
                        <div className="flex justify-between">
                            <span>
                                Registration
                            </span>

                            <span>
                                {event.registration_required
                                    ? "Enabled"
                                    : "Disabled"}
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span>
                                Attendance QR
                            </span>

                            <span>
                                {event.attendance_qr_enabled
                                    ? "Enabled"
                                    : "Disabled"}
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span>
                                Certificates
                            </span>

                            <span>
                                {event.certificates_enabled
                                    ? "Enabled"
                                    : "Disabled"}
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span>
                                Featured
                            </span>

                            <span>
                                {event.featured
                                    ? "Yes"
                                    : "No"}
                            </span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {event.cover_image && (
                <Card>
                    <CardHeader>
                        <CardTitle>
                            Cover Image
                        </CardTitle>
                    </CardHeader>

                    <CardContent>
                        <img
                            src={
                                event.cover_image
                            }
                            alt={
                                event.title
                            }
                            className="max-h-[500px] w-full rounded-xl object-cover"
                        />
                    </CardContent>
                </Card>
            )}
        </div>
    );
}