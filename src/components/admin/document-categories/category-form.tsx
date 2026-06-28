"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

import { Textarea } from "@/components/ui/textarea";

import {
    createDocumentCategory,
    updateDocumentCategory,
} from "@/lib/documents/document-category-actions";

interface Props {
    mode: "create" | "edit";
    category?: any;
}

export function CategoryForm({
                                 mode,
                                 category,
                             }: Props) {
    const router =
        useRouter();

    const [loading, setLoading] =
        useState(false);

    const [form, setForm] =
        useState({
            name:
                category?.name ??
                "",

            description:
                category?.description ??
                "",
        });

    async function handleSubmit(
        e: React.FormEvent
    ) {
        e.preventDefault();

        try {
            setLoading(true);

            if (
                mode === "create"
            ) {
                await createDocumentCategory(
                    form
                );
            } else {
                await updateDocumentCategory(
                    category.id,
                    form
                );
            }

            router.push(
                "/admin/document-categories"
            );

            router.refresh();
        } finally {
            setLoading(false);
        }
    }

    return (
        <form
            onSubmit={
                handleSubmit
            }
            className="space-y-4"
        >
            <Input
                placeholder="Category Name"
                value={
                    form.name
                }
                onChange={(e) =>
                    setForm({
                        ...form,
                        name:
                        e.target
                            .value,
                    })
                }
            />

            <Textarea
                placeholder="Description"
                value={
                    form.description
                }
                onChange={(e) =>
                    setForm({
                        ...form,
                        description:
                        e.target
                            .value,
                    })
                }
            />

            <Button
                type="submit"
                disabled={
                    loading
                }
            >
                {loading
                    ? "Saving..."
                    : mode ===
                    "create"
                        ? "Create Category"
                        : "Save Changes"}
            </Button>
        </form>
    );
}