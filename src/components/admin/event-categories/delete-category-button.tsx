"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import { deleteCategory } from "@/lib/events/category-actions";

interface DeleteCategoryButtonProps {
    id: string;
    name: string;
}

export function DeleteCategoryButton({
                                         id,
                                         name,
                                     }: DeleteCategoryButtonProps) {
    const router = useRouter();

    const [pending, startTransition] =
        useTransition();

    function handleDelete() {
        const confirmed =
            window.confirm(
                `Delete "${name}"?`
            );

        if (!confirmed) {
            return;
        }

        startTransition(
            async () => {
                try {
                    await deleteCategory(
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
                        "Failed to delete category."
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
            disabled={
                pending
            }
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