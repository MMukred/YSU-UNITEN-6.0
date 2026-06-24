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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { FileUpload } from "@/components/shared/file-upload";

import {
    createDocument,
    updateDocument,
} from "@/lib/documents/document-actions";

interface DocumentFormProps {
    mode: "create" | "edit";
    document?: any;
    categories: any[];
}

export function DocumentForm({
                                 mode,
                                 document,
                                 categories,
                             }: DocumentFormProps) {
    const router = useRouter();

    const [loading, setLoading] =
        useState(false);

    const [form, setForm] =
        useState({
            category_id:
                document?.category_id ??
                "",

            title:
                document?.title ?? "",

            description:
                document?.description ??
                "",

            file_url:
                document?.file_url ??
                "",

            file_size:
                document?.file_size ??
                0,

            visibility:
                document?.visibility ??
                "public",

            published:
                document?.published ??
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

            if (
                mode === "create"
            ) {
                await createDocument(
                    form
                );
            } else {
                await updateDocument(
                    document.id,
                    form
                );
            }

            router.push(
                "/admin/documents"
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
                        Document Information
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                    <Input
                        placeholder="Document Title"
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
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Document File
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    <FileUpload
                        bucket="documents"
                        value={
                            form.file_url
                        }
                        accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
                        onChange={(url) =>
                            updateField(
                                "file_url",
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

                <CardContent className="space-y-4">
                    <Select
                        value={
                            form.visibility
                        }
                        onValueChange={(
                            value
                        ) =>
                            updateField(
                                "visibility",
                                value
                            )
                        }
                    >
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="public">
                                Public
                            </SelectItem>

                            <SelectItem value="members">
                                Members Only
                            </SelectItem>

                            <SelectItem value="committee">
                                Committee Only
                            </SelectItem>

                            <SelectItem value="private">
                                Private
                            </SelectItem>
                        </SelectContent>
                    </Select>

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
                        ? "Create Document"
                        : "Save Changes"}
            </Button>
        </form>
    );
}