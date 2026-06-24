"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import { deleteAlbum } from "@/lib/gallery/gallery-actions";

interface Props {
    id: string;
    title: string;
}

export function DeleteAlbumButton({
                                      id,
                                      title,
                                  }: Props) {
    const router = useRouter();

    const [pending, startTransition] =
        useTransition();

    function handleDelete() {
        if (
            !window.confirm(
                `Delete "${title}"?`
            )
        ) {
            return;
        }

        startTransition(
            async () => {
                try {
                    await deleteAlbum(
                        id
                    );

                    router.push(
                        "/admin/gallery"
                    );

                    router.refresh();
                } catch (
                    error
                    ) {
                    console.error(
                        error
                    );
                }
            }
        );
    }

    return (
        <Button
            variant="destructive"
            disabled={pending}
            onClick={
                handleDelete
            }
        >
            <Trash2 className="mr-2 h-4 w-4" />

            {pending
                ? "Deleting..."
                : "Delete Album"}
        </Button>
    );
}