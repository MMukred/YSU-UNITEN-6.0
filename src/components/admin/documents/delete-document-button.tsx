"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import { deleteDocument } from "@/lib/documents/document-actions";

interface Props {
    id: string;
    title: string;
}

export function DeleteDocumentButton({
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
                await deleteDocument(
                    id
                );

                router.refresh();
            }
        );
    }

    return (
        <Button
            size="sm"
            variant="destructive"
            disabled={pending}
            onClick={
                handleDelete
            }
        >
            <Trash2 className="mr-2 h-4 w-4" />

            {pending
                ? "Deleting..."
                : "Delete"}
        </Button>
    );
}