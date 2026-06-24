"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import { deletePartner } from "@/lib/partners/partner-actions";

interface Props {
    id: string;
    name: string;
}

export function DeletePartnerButton({
                                        id,
                                        name,
                                    }: Props) {
    const router = useRouter();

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
                try {
                    await deletePartner(
                        id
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
            size="sm"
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