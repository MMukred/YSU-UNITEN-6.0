"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import { deleteDocumentCategory } from "@/lib/documents/document-category-actions";

interface Props {
    id: string;
    name: string;
}

export function DeleteCategoryButton({
                                         id,
                                         name,
                                     }: Props) {
    const router =
        useRouter();

    const [pending, startTransition] =
        useTransition();

    function handleDelete() {
        if (
            !window.confirm(
                `Delete "${name}"?`
            )
        ) {
            return;
        }

        startTransition(
            async () => {
                await deleteDocumentCategory(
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

            Delete
        </Button>
    );
}