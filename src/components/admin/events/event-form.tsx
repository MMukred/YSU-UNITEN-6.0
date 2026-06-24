"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FileUpload } from "@/components/shared/file-upload";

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
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

import {
    createEvent,
    updateEvent,
} from "@/lib/events/event-actions";

interface EventFormProps {
    mode: "create" | "edit";
    event?: any;
    categories: any[];
}

export function EventForm({
                              mode,
                              event,
                              categories,
                          }: EventFormProps) {
    const router = useRouter();

    const [loading, setLoading] =
        useState(false);

    const [form, setForm] =
        useState({
            title:
                event?.title ?? "",

            slug:
                event?.slug ?? "",

            excerpt:
                event?.excerpt ?? "",

            cover_image:
                event?.cover_image ?? "",

            description:
                event?.description ??
                "",

            category_id:
                event?.category_id ??
                "",

            location:
                event?.location ?? "",

            capacity:
                event?.capacity ?? "",

            registration_required:
                event?.registration_required ??
                false,

            registration_open:
                event?.registration_open
                    ? new Date(
                        event.registration_open
                    )
                        .toISOString()
                        .slice(
                            0,
                            16
                        )
                    : "",

            registration_close:
                event?.registration_close
                    ? new Date(
                        event.registration_close
                    )
                        .toISOString()
                        .slice(
                            0,
                            16
                        )
                    : "",

            event_start:
                event?.event_start
                    ? new Date(
                        event.event_start
                    )
                        .toISOString()
                        .slice(
                            0,
                            16
                        )
                    : "",

            event_end:
                event?.event_end
                    ? new Date(
                        event.event_end
                    )
                        .toISOString()
                        .slice(
                            0,
                            16
                        )
                    : "",

            featured:
                event?.featured ??
                false,

            attendance_qr_enabled:
                event?.attendance_qr_enabled ??
                false,

            certificates_enabled:
                event?.certificates_enabled ??
                false,

            status:
                event?.status ??
                "draft",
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

            const payload = {
                ...form,

                capacity:
                    form.capacity
                        ? Number(
                            form.capacity
                        )
                        : null,
            };

            if (
                mode === "create"
            ) {
                await createEvent(
                    payload as any
                );
            } else {
                await updateEvent(
                    event.id,
                    payload as any
                );
            }

            router.push(
                "/admin/events"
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
                        Event Information
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                    <Input
                        placeholder="Event Title"
                        value={
                            form.title
                        }
                        onChange={(
                            e
                        ) => {
                            const title =
                                e.target
                                    .value;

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
                        value={
                            form.slug
                        }
                        onChange={(
                            e
                        ) =>
                            updateField(
                                "slug",
                                e.target
                                    .value
                            )
                        }
                    />

                    <Input
                        placeholder="Excerpt"
                        value={
                            form.excerpt
                        }
                        onChange={(
                            e
                        ) =>
                            updateField(
                                "excerpt",
                                e.target
                                    .value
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
                            updateField(
                                "description",
                                e.target
                                    .value
                            )
                        }
                    />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Organization
                    </CardTitle>
                </CardHeader>

                <CardContent className="grid gap-4 md:grid-cols-2">
                    <Select
                        value={
                            form.category_id
                        }
                        onValueChange={(
                            value
                        ) =>
                            updateField(
                                "category_id",
                                value
                            )
                        }
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Select Category" />
                        </SelectTrigger>

                        <SelectContent>
                            {categories.map(
                                (
                                    category
                                ) => (
                                    <SelectItem
                                        key={
                                            category.id
                                        }
                                        value={
                                            category.id
                                        }
                                    >
                                        {
                                            category.name
                                        }
                                    </SelectItem>
                                )
                            )}
                        </SelectContent>
                    </Select>

                    <Input
                        placeholder="Location"
                        value={
                            form.location
                        }
                        onChange={(
                            e
                        ) =>
                            updateField(
                                "location",
                                e.target
                                    .value
                            )
                        }
                    />

                    <Input
                        type="number"
                        placeholder="Capacity"
                        value={
                            form.capacity
                        }
                        onChange={(
                            e
                        ) =>
                            updateField(
                                "capacity",
                                e.target
                                    .value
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

                <CardContent className="space-y-4">
                    <FileUpload
                        bucket="events"
                        value={form.cover_image}
                        onChange={(url) =>
                            updateField(
                                "cover_image",
                                url
                            )
                        }
                    />

                    {form.cover_image && (
                        <img
                            src={
                                form.cover_image
                            }
                            alt="Preview"
                            className="h-64 w-full rounded-xl border object-cover"
                        />
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Registration
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-5">
                    <div className="flex items-center justify-between">
                        <span>
                            Registration Required
                        </span>

                        <Switch
                            checked={
                                form.registration_required
                            }
                            onCheckedChange={(
                                value
                            ) =>
                                updateField(
                                    "registration_required",
                                    value
                                )
                            }
                        />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <Input
                            type="datetime-local"
                            value={
                                form.registration_open
                            }
                            onChange={(
                                e
                            ) =>
                                updateField(
                                    "registration_open",
                                    e.target
                                        .value
                                )
                            }
                        />

                        <Input
                            type="datetime-local"
                            value={
                                form.registration_close
                            }
                            onChange={(
                                e
                            ) =>
                                updateField(
                                    "registration_close",
                                    e.target
                                        .value
                                )
                            }
                        />
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>
                        Event Schedule
                    </CardTitle>
                </CardHeader>

                <CardContent className="grid gap-4 md:grid-cols-2">
                    <Input
                        type="datetime-local"
                        value={
                            form.event_start
                        }
                        onChange={(
                            e
                        ) =>
                            updateField(
                                "event_start",
                                e.target
                                    .value
                            )
                        }
                    />

                    <Input
                        type="datetime-local"
                        value={
                            form.event_end
                        }
                        onChange={(
                            e
                        ) =>
                            updateField(
                                "event_end",
                                e.target
                                    .value
                            )
                        }
                    />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Features
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-5">
                    <div className="flex items-center justify-between">
                        <span>
                            Featured Event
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
                            Attendance QR
                        </span>

                        <Switch
                            checked={
                                form.attendance_qr_enabled
                            }
                            onCheckedChange={(
                                value
                            ) =>
                                updateField(
                                    "attendance_qr_enabled",
                                    value
                                )
                            }
                        />
                    </div>

                    <div className="flex items-center justify-between">
                        <span>
                            Certificates
                        </span>

                        <Switch
                            checked={
                                form.certificates_enabled
                            }
                            onCheckedChange={(
                                value
                            ) =>
                                updateField(
                                    "certificates_enabled",
                                    value
                                )
                            }
                        />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Publishing
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    <Select
                        value={
                            form.status
                        }
                        onValueChange={(
                            value
                        ) =>
                            updateField(
                                "status",
                                value
                            )
                        }
                    >
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="draft">
                                Draft
                            </SelectItem>

                            <SelectItem value="published">
                                Published
                            </SelectItem>

                            <SelectItem value="archived">
                                Archived
                            </SelectItem>
                        </SelectContent>
                    </Select>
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
                        ? "Create Event"
                        : "Save Changes"}
            </Button>
        </form>
    );
}