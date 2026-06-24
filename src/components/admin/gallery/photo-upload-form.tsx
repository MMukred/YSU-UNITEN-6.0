"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { FileUpload } from "@/components/shared/file-upload";

import { addPhotoToAlbum } from "@/lib/gallery/photo-actions";

interface Props {
    albumId: string;
}

export function PhotoUploadForm({
                                    albumId,
                                }: Props) {
    const router = useRouter();

    const [imageUrl, setImageUrl] =
        useState("");

    const [caption, setCaption] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    async function handleSubmit(
        e: React.FormEvent
    ) {
        e.preventDefault();

        if (!imageUrl) {
            return;
        }

        try {
            setLoading(true);

            await addPhotoToAlbum(
                albumId,
                imageUrl,
                caption
            );

            router.push(
                `/admin/gallery/${albumId}`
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
                        Upload Photo
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                    <FileUpload
                        bucket="gallery"
                        value={imageUrl}
                        onChange={
                            setImageUrl
                        }
                    />

                    <Input
                        placeholder="Caption"
                        value={caption}
                        onChange={(e) =>
                            setCaption(
                                e.target
                                    .value
                            )
                        }
                    />
                </CardContent>
            </Card>

            <Button
                type="submit"
                disabled={
                    loading ||
                    !imageUrl
                }
                className="w-full"
            >
                {loading
                    ? "Uploading..."
                    : "Add Photo"}
            </Button>
        </form>
    );
}