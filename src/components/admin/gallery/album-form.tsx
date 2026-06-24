"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
    createAlbum,
    updateAlbum,
} from "@/lib/gallery/gallery-actions";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

import { FileUpload } from "@/components/shared/file-upload";

interface AlbumFormProps {
    mode: "create" | "edit";
    album?: any;
}

export function AlbumForm({
                              mode,
                              album,
                          }: AlbumFormProps) {
    const router = useRouter();

    const [loading, setLoading] =
        useState(false);

    const [form, setForm] =
        useState({
            title:
                album?.title ?? "",

            description:
                album?.description ??
                "",

            cover_image:
                album?.cover_image ??
                "",

            published:
                album?.published ??
                true,
        });

    function updateField(
        field: string,
        value: any
    ) {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));
    }

    async function handleSubmit(
        e: React.FormEvent
    ) {
        e.preventDefault();

        try {
            setLoading(true);

            if (mode === "create") {
                await createAlbum(
                    form
                );
            } else {
                await updateAlbum(
                    album.id,
                    form
                );
            }

            router.push(
                "/admin/gallery"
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
            className="space-y-6"
        >
            <Card>
                <CardHeader>
                    <CardTitle>
                        Album Information
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                    <Input
                        placeholder="Album Title"
                        value={
                            form.title
                        }
                        onChange={(e) =>
                            updateField(
                                "title",
                                e.target.value
                            )
                        }
                    />

                    <Textarea
                        placeholder="Description"
                        value={
                            form.description
                        }
                        onChange={(e) =>
                            updateField(
                                "description",
                                e.target.value
                            )
                        }
                    />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Cover Image
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    <FileUpload
                        bucket="gallery"
                        value={
                            form.cover_image
                        }
                        onChange={(url) =>
                            updateField(
                                "cover_image",
                                url
                            )
                        }
                    />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Visibility
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    <div className="flex items-center justify-between">
                        <span>
                            Published
                        </span>

                        <Switch
                            checked={
                                form.published
                            }
                            onCheckedChange={(
                                value
                            ) =>
                                updateField(
                                    "published",
                                    value
                                )
                            }
                        />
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
                    ? "Saving..."
                    : mode ===
                    "create"
                        ? "Create Album"
                        : "Save Changes"}
            </Button>
        </form>
    );
}