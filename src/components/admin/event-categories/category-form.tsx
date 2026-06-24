"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
    createCategory,
    updateCategory,
} from "@/lib/events/category-actions";

interface CategoryFormProps {
    mode: "create" | "edit";
    category?: {
        id: string;
        name: string;
        description?: string | null;
        color?: string | null;
        icon?: string | null;
    };
}

export function CategoryForm({
                                 mode,
                                 category,
                             }: CategoryFormProps) {
    const router = useRouter();

    const [loading, setLoading] =
        useState(false);

    const [form, setForm] =
        useState({
            name:
                category?.name ?? "",

            description:
                category?.description ??
                "",

            color:
                category?.color ??
                "#0f2747",

            icon:
                category?.icon ?? "",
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
                await createCategory(
                    form
                );
            } else {
                await updateCategory(
                    category!.id,
                    form
                );
            }

            router.push(
                "/admin/event-categories"
            );

            router.refresh();
        } catch (
            error
            ) {
            console.error(
                error
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <form
            onSubmit={
                handleSubmit
            }
            className="space-y-6"
        >
            <Card>
                <CardHeader>
                    <CardTitle>
                        Category Information
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                    <Input
                        placeholder="Category Name"
                        value={
                            form.name
                        }
                        onChange={(
                            e
                        ) =>
                            setForm(
                                (
                                    prev
                                ) => ({
                                    ...prev,
                                    name: e
                                        .target
                                        .value,
                                })
                            )
                        }
                    />

                    <Textarea
                        placeholder="Description"
                        value={
                            form.description
                        }
                        onChange={(
                            e
                        ) =>
                            setForm(
                                (
                                    prev
                                ) => ({
                                    ...prev,
                                    description:
                                    e
                                        .target
                                        .value,
                                })
                            )
                        }
                    />

                    <div className="space-y-2">
                        <label className="text-sm font-medium">
                            Color
                        </label>

                        <input
                            type="color"
                            value={
                                form.color
                            }
                            onChange={(
                                e
                            ) =>
                                setForm(
                                    (
                                        prev
                                    ) => ({
                                        ...prev,
                                        color: e
                                            .target
                                            .value,
                                    })
                                )
                            }
                            className="h-12 w-full cursor-pointer rounded-xl border"
                        />
                    </div>

                    <Input
                        placeholder="Icon Name"
                        value={
                            form.icon
                        }
                        onChange={(
                            e
                        ) =>
                            setForm(
                                (
                                    prev
                                ) => ({
                                    ...prev,
                                    icon: e
                                        .target
                                        .value,
                                })
                            )
                        }
                    />

                    <div className="rounded-2xl border p-4">
                        <div className="flex items-center gap-3">
                            <div
                                className="h-5 w-5 rounded-full border"
                                style={{
                                    background:
                                    form.color,
                                }}
                            />

                            <div>
                                <p className="font-medium">
                                    {form.name ||
                                        "Preview"}
                                </p>

                                <p className="text-sm text-muted-foreground">
                                    {form.description ||
                                        "Category description"}
                                </p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Button
                type="submit"
                disabled={
                    loading
                }
                className="w-full"
            >
                {loading
                    ? mode ===
                    "create"
                        ? "Creating..."
                        : "Updating..."
                    : mode ===
                    "create"
                        ? "Create Category"
                        : "Save Changes"}
            </Button>
        </form>
    );
}