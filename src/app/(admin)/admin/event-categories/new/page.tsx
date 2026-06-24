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

import { createCategory } from "@/lib/events/category-actions";

export default function NewCategoryPage() {
    const router = useRouter();

    const [loading, setLoading] =
        useState(false);

    const [form, setForm] =
        useState({
            name: "",
            description: "",
            color: "#0f2747",
            icon: "",
        });

    async function handleSubmit(
        e: React.FormEvent
    ) {
        e.preventDefault();

        try {
            setLoading(true);

            await createCategory(
                form
            );

            router.push(
                "/admin/event-categories"
            );

            router.refresh();
        } catch (error) {
            console.error(
                error
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="mx-auto max-w-3xl space-y-6">
            <div>
                <h1 className="text-3xl font-bold">
                    Create Category
                </h1>

                <p className="text-muted-foreground">
                    Create a new event category.
                </p>
            </div>

            <form
                onSubmit={
                    handleSubmit
                }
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
                                className="h-12 w-full rounded-lg border"
                            />
                        </div>

                        <Input
                            placeholder="Icon Name (Calendar, Users, Trophy)"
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
                    </CardContent>
                </Card>

                <Button
                    type="submit"
                    disabled={
                        loading
                    }
                    className="mt-6 w-full"
                >
                    {loading
                        ? "Creating..."
                        : "Create Category"}
                </Button>
            </form>
        </div>
    );
}