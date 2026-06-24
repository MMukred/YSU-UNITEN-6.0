import Link from "next/link";

import { createClient } from "@/lib/supabase/server";

import { StatCard } from "@/components/admin/dashboard/stat-card";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

export default async function AdminDashboardPage() {
    const supabase =
        await createClient();

    const [
        profilesResult,
        eventsResult,
        announcementsResult,
        documentsResult,
        galleryResult,
        applicationsResult,
        recentEventsResult,
        recentAnnouncementsResult,
    ] = await Promise.all([
        supabase
            .from("profiles")
            .select("*", {
                count: "exact",
                head: true,
            }),

        supabase
            .from("events")
            .select("*", {
                count: "exact",
                head: true,
            }),

        supabase
            .from("announcements")
            .select("*", {
                count: "exact",
                head: true,
            }),

        supabase
            .from("documents")
            .select("*", {
                count: "exact",
                head: true,
            }),

        supabase
            .from("gallery_items")
            .select("*", {
                count: "exact",
                head: true,
            }),

        supabase
            .from(
                "committee_applications"
            )
            .select("*", {
                count: "exact",
                head: true,
            }),

        supabase
            .from("events")
            .select("*")
            .order(
                "created_at",
                {
                    ascending:
                        false,
                }
            )
            .limit(5),

        supabase
            .from(
                "announcements"
            )
            .select("*")
            .order(
                "created_at",
                {
                    ascending:
                        false,
                }
            )
            .limit(5),
    ]);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">
                    Dashboard
                </h1>

                <p className="text-muted-foreground">
                    YSU UNITEN
                    Administration
                    Overview
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                <StatCard
                    title="Members"
                    value={
                        profilesResult.count ??
                        0
                    }
                />

                <StatCard
                    title="Events"
                    value={
                        eventsResult.count ??
                        0
                    }
                />

                <StatCard
                    title="Announcements"
                    value={
                        announcementsResult.count ??
                        0
                    }
                />

                <StatCard
                    title="Documents"
                    value={
                        documentsResult.count ??
                        0
                    }
                />

                <StatCard
                    title="Gallery Images"
                    value={
                        galleryResult.count ??
                        0
                    }
                />

                <StatCard
                    title="Committee Applications"
                    value={
                        applicationsResult.count ??
                        0
                    }
                />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>
                            Recent Events
                        </CardTitle>
                    </CardHeader>

                    <CardContent>
                        <div className="space-y-3">
                            {recentEventsResult.data?.map(
                                (
                                    event: any
                                ) => (
                                    <div
                                        key={
                                            event.id
                                        }
                                        className="rounded-lg border p-3"
                                    >
                                        <p className="font-medium">
                                            {event.title}
                                        </p>
                                    </div>
                                )
                            )}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>
                            Recent Announcements
                        </CardTitle>
                    </CardHeader>

                    <CardContent>
                        <div className="space-y-3">
                            {recentAnnouncementsResult.data?.map(
                                (
                                    announcement: any
                                ) => (
                                    <div
                                        key={
                                            announcement.id
                                        }
                                        className="rounded-lg border p-3"
                                    >
                                        <p className="font-medium">
                                            {
                                                announcement.title
                                            }
                                        </p>
                                    </div>
                                )
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Quick Actions
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    <div className="flex flex-wrap gap-3">
                        <Link
                            href="/admin/events"
                            className="rounded-lg border px-4 py-2"
                        >
                            Create Event
                        </Link>

                        <Link
                            href="/admin/announcements"
                            className="rounded-lg border px-4 py-2"
                        >
                            New Announcement
                        </Link>

                        <Link
                            href="/admin/members"
                            className="rounded-lg border px-4 py-2"
                        >
                            Manage Members
                        </Link>

                        <Link
                            href="/admin/documents"
                            className="rounded-lg border px-4 py-2"
                        >
                            Upload Document
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}