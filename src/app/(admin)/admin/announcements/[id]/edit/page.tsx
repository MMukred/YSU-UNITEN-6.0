import { notFound } from "next/navigation";

import { AnnouncementForm } from "@/components/admin/announcements/announcement-form";

import {
    getAnnouncementById,
} from "@/lib/announcements/announcement-service";

interface Props {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditAnnouncementPage({
                                                       params,
                                                   }: Props) {
    const { id } =
        await params;

    let announcement;

    try {
        announcement =
            await getAnnouncementById(
                id
            );
    } catch {
        notFound();
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">
                    Edit Announcement
                </h1>

                <p className="text-muted-foreground">
                    Update announcement details.
                </p>
            </div>

            <AnnouncementForm
                mode="edit"
                announcement={
                    announcement
                }
            />
        </div>
    );
}