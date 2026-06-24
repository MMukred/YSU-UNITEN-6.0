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
import { Switch } from "@/components/ui/switch";

import { FileUpload } from "@/components/shared/file-upload";

import {
    createAnnouncement,
} from "@/lib/announcements/announcement-actions";

interface AnnouncementFormProps {
    mode: "create" | "edit";
    announcement?: any;
}

export function AnnouncementForm({
                                     mode,
                                     announcement,
                                 }: AnnouncementFormProps) {
    const router = useRouter();

    const [loading, setLoading] =
        useState(false);

    const [form, setForm] =
        useState({
            title:
                announcement?.title ?? "",

            slug:
                announcement?.slug ?? "",

            excerpt:
                announcement?.excerpt ?? "",

            content:
                announcement?.content ?? "",

            featured_image:
                announcement?.featured_image ??
                "",

            featured:
                announcement?.featured ??
                false,

            published:
                announcement?.published ??
                false,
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

            await createAnnouncement({
                ...form,
                published_at:
                    form.published
                        ? new Date().toISOString()
                        : null,
            });

            router.push(
                "/admin/announcements"
            );

            router.refresh();
        } finally {
            setLoading(false);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-6"
        >
            <Card>
                <CardHeader>
                    <CardTitle>
                        Announcement Information
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                    <Input
                        placeholder="Title"
                        value={form.title}
                        onChange={(e) => {
                            const title =
                                e.target.value;

                            updateField(
                                "title",
                                title
                            );

                            if (
                                mode ===
                                "create"
                            ) {
                                updateField(
                                    "slug",
                                    title
                                        .toLowerCase()
                                        .replace(
                                            /[^a-z0-9]+/g,
                                            "-"
                                        )
                                        .replace(
                                            /^-|-$/g,
                                            ""
                                        )
                                );
                            }
                        }}
                    />

                    <Input
                        placeholder="Slug"
                        value={form.slug}
                        onChange={(e) =>
                            updateField(
                                "slug",
                                e.target.value
                            )
                        }
                    />

                    <Input
                        placeholder="Excerpt"
                        value={
                            form.excerpt
                        }
                        onChange={(e) =>
                            updateField(
                                "excerpt",
                                e.target.value
                            )
                        }
                    />

                    <Textarea
                        placeholder="Content"
                        value={
                            form.content
                        }
                        onChange={(e) =>
                            updateField(
                                "content",
                                e.target.value
                            )
                        }
                        className="min-h-[250px]"
                    />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Featured Image
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    <FileUpload
                        bucket="documents"
                        value={
                            form.featured_image
                        }
                        onChange={(url) =>
                            updateField(
                                "featured_image",
                                url
                            )
                        }
                    />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Publishing
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <span>
                            Featured
                        </span>

                        <Switch
                            checked={
                                form.featured
                            }
                            onCheckedChange={(
                                value
                            ) =>
                                updateField(
                                    "featured",
                                    value
                                )
                            }
                        />
                    </div>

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
                className="w-full"
                disabled={loading}
            >
                {loading
                    ? "Saving..."
                    : "Create Announcement"}
            </Button>
        </form>
    );
}