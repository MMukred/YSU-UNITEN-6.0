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
    createPartner,
    updatePartner,
} from "@/lib/partners/partner-actions";

interface PartnerFormProps {
    mode: "create" | "edit";
    partner?: {
        id: string;
        name: string;
        description?: string | null;
        logo_url?: string | null;
        website_url?: string | null;
        sponsor_level?: string | null;
        featured: boolean;
        active: boolean;
    };
}

export function PartnerForm({
                                mode,
                                partner,
                            }: PartnerFormProps) {
    const router = useRouter();

    const [loading, setLoading] =
        useState(false);

    const [form, setForm] =
        useState({
            name:
                partner?.name ?? "",

            description:
                partner?.description ??
                "",

            logo_url:
                partner?.logo_url ??
                "",

            website_url:
                partner?.website_url ??
                "",

            sponsor_level:
                partner?.sponsor_level ??
                "community",

            featured:
                partner?.featured ??
                false,

            active:
                partner?.active ??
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
                await createPartner(
                    form
                );
            } else {
                await updatePartner(
                    partner!.id,
                    form
                );
            }

            router.push(
                "/admin/partners"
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
                        Partner Information
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                    <Input
                        placeholder="Partner Name"
                        value={
                            form.name
                        }
                        onChange={(e) =>
                            updateField(
                                "name",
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

                    <Input
                        placeholder="Website URL"
                        value={
                            form.website_url
                        }
                        onChange={(e) =>
                            updateField(
                                "website_url",
                                e.target.value
                            )
                        }
                    />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Partner Logo
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    <FileUpload
                        bucket="partners"
                        value={
                            form.logo_url
                        }
                        onChange={(url) =>
                            updateField(
                                "logo_url",
                                url
                            )
                        }
                    />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Sponsorship
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                    <Select
                        value={
                            form.sponsor_level
                        }
                        onValueChange={(
                            value
                        ) =>
                            updateField(
                                "sponsor_level",
                                value
                            )
                        }
                    >
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="gold">
                                Gold
                            </SelectItem>

                            <SelectItem value="silver">
                                Silver
                            </SelectItem>

                            <SelectItem value="bronze">
                                Bronze
                            </SelectItem>

                            <SelectItem value="community">
                                Community
                            </SelectItem>
                        </SelectContent>
                    </Select>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Visibility
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-5">
                    <div className="flex items-center justify-between">
                        <span>
                            Featured Partner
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
                            Active
                        </span>

                        <Switch
                            checked={
                                form.active
                            }
                            onCheckedChange={(
                                value
                            ) =>
                                updateField(
                                    "active",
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
                        ? "Create Partner"
                        : "Save Changes"}
            </Button>
        </form>
    );
}