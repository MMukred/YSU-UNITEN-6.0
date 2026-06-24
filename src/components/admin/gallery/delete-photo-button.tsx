"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import { deletePhoto } from "@/lib/gallery/photo-actions";

interface Props {
    id: string;
    albumId: string;
}

export function DeletePhotoButton({
                                      id,
                                      albumId,
                                  }: Props) {
    const router = useRouter();

    const [pending, startTransition] =
        useTransition();

    function handleDelete() {
        if (
            !window.confirm(
                "Delete this photo?"
            )
        ) {
            return;
        }

        startTransition(
            async () => {
                try {
                    await deletePhoto(
                        id,
                        albumId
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
            size="icon"
            variant="destructive"
            disabled={pending}
            onClick={
                handleDelete
            }
        >
            <Trash2 className="h-4 w-4" />
        </Button>
    );
}