"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import { deleteAnnouncement } from "@/lib/announcements/announcement-actions";

interface DeleteAnnouncementButtonProps {
    id: string;
    title: string;
}

export function DeleteAnnouncementButton({
                                             id,
                                             title,
                                         }: DeleteAnnouncementButtonProps) {
    const router = useRouter();

    const [pending, startTransition] =
        useTransition();

    function handleDelete() {
        const confirmed =
            window.confirm(
                `Delete "${title}"?`
            );

        if (!confirmed) {
            return;
        }

        startTransition(
            async () => {
                try {
                    await deleteAnnouncement(
                        id
                    );

                    router.refresh();
                } catch (
                    error
                    ) {
                    console.error(
                        error
                    );

                    alert(
                        "Failed to delete announcement."
                    );
                }
            }
        );
    }

    return (
        <Button
            type="button"
            variant="destructive"
            size="sm"
            disabled={pending}
            onClick={handleDelete}
        >
            <Trash2 className="mr-2 h-4 w-4" />

            {pending
                ? "Deleting..."
                : "Delete"}
        </Button>
    );
}