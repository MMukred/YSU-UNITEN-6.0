import Link from "next/link";

import { Button } from "@/components/ui/button";

import { getAnnouncements } from "@/lib/announcements/announcement-service";

import { DeleteAnnouncementButton } from "@/components/admin/announcements/delete-announcement-button";

export default async function AnnouncementsPage() {
    const announcements =
        await getAnnouncements();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">
                        Announcements
                    </h1>

                    <p className="text-muted-foreground">
                        Manage announcements and news.
                    </p>
                </div>

                <Button asChild>
                    <Link href="/admin/announcements/new">
                        Create Announcement
                    </Link>
                </Button>
            </div>

            <div className="grid gap-4">
                {announcements.length === 0 ? (
                    <div className="rounded-2xl border border-dashed p-10 text-center">
                        <h3 className="text-lg font-semibold">
                            No Announcements
                        </h3>

                        <p className="mt-2 text-muted-foreground">
                            Create your first announcement.
                        </p>
                    </div>
                ) : (
                    announcements.map(
                        (
                            announcement
                        ) => (
                            <div
                                key={
                                    announcement.id
                                }
                                className="rounded-2xl border p-5"
                            >
                                <div className="flex items-start justify-between gap-6">
                                    <div>
                                        <h3 className="font-semibold">
                                            {
                                                announcement.title
                                            }
                                        </h3>

                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {
                                                announcement.excerpt
                                            }
                                        </p>

                                        <div className="mt-3 flex gap-2">
                                            {announcement.featured && (
                                                <span className="rounded-full bg-amber-500/10 px-2 py-1 text-xs text-amber-600">
                                                    Featured
                                                </span>
                                            )}

                                            {announcement.published ? (
                                                <span className="rounded-full bg-green-500/10 px-2 py-1 text-xs text-green-600">
                                                    Published
                                                </span>
                                            ) : (
                                                <span className="rounded-full bg-muted px-2 py-1 text-xs">
                                                    Draft
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <Button
                                        asChild
                                        size="sm"
                                        variant="outline"
                                    >
                                        <div className="flex items-center gap-2">
                                            <Button
                                                asChild
                                                size="sm"
                                                variant="outline"
                                            >
                                                <Link
                                                    href={`/admin/announcements/${announcement.id}/edit`}
                                                >
                                                    Edit
                                                </Link>
                                            </Button>

                                            <DeleteAnnouncementButton
                                                id={announcement.id}
                                                title={announcement.title}
                                            />
                                        </div>
                                    </Button>
                                </div>
                            </div>
                        )
                    )
                )}
            </div>
        </div>
    );
}