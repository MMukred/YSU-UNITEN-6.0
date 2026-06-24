import { notFound } from "next/navigation";
import { DeleteAlbumButton } from "@/components/admin/gallery/delete-album-button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import {
    Button,
} from "@/components/ui/button";


import { DeletePhotoButton } from "@/components/admin/gallery/delete-photo-button";

import Link from "next/link";

import {
    getAlbumById,
    getAlbumItems,
} from "@/lib/gallery/gallery-service";

interface Props {
    params: Promise<{
        id: string;
    }>;
}

export default async function AlbumPage({
                                            params,
                                        }: Props) {
    const { id } =
        await params;

    let album;
    let items;

    try {
        [album, items] =
            await Promise.all([
                getAlbumById(id),
                getAlbumItems(id),
            ]);
    } catch {
        notFound();
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">
                        {album.title}
                    </h1>

                    <p className="text-muted-foreground">
                        {album.description}
                    </p>
                </div>

                <div className="flex gap-2">
                    <Button
                        asChild
                        variant="outline"
                    >
                        <DeleteAlbumButton
                            id={album.id}
                            title={album.title}
                        />
                    </Button>

                    <Button asChild>
                        <DeleteAlbumButton
                            id={album.id}
                            title={album.title}
                        />
                    </Button>
                </div>
            </div>

            {album.cover_image && (
                <Card>
                    <CardContent className="p-0">
                        <img
                            src={
                                album.cover_image
                            }
                            alt={
                                album.title
                            }
                            className="h-[350px] w-full rounded-3xl object-cover"
                        />
                    </CardContent>
                </Card>
            )}

            <Card>
                <CardHeader>
                    <CardTitle>
                        Album Information
                    </CardTitle>
                </CardHeader>

                <CardContent className="grid gap-4 md:grid-cols-3">
                    <div>
                        <p className="text-sm text-muted-foreground">
                            Status
                        </p>

                        <p className="font-medium">
                            {album.published
                                ? "Published"
                                : "Draft"}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-muted-foreground">
                            Photos
                        </p>

                        <p className="font-medium">
                            {items.length}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-muted-foreground">
                            Created
                        </p>

                        <p className="font-medium">
                            {new Date(
                                album.created_at
                            ).toLocaleDateString()}
                        </p>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Photos
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    {items.length ===
                    0 ? (
                        <div className="rounded-2xl border border-dashed p-10 text-center">
                            No photos uploaded.
                        </div>
                    ) : (
                        <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-4">
                            {items.map(
                                (
                                    item
                                ) => (
                                    <div
                                        key={item.id}
                                        className="overflow-hidden rounded-2xl border"
                                    >
                                        <div className="relative">
                                            <img
                                                src={
                                                    item.image_url
                                                }
                                                alt={
                                                    item.caption ??
                                                    ""
                                                }
                                                className="h-48 w-full object-cover"
                                            />

                                            <div className="absolute right-2 top-2">
                                                <DeletePhotoButton
                                                    id={item.id}
                                                    albumId={album.id}
                                                />
                                            </div>
                                        </div>

                                        <div className="p-3">
                                            <p className="truncate text-sm">
                                                {item.caption ||
                                                    "No caption"}
                                            </p>
                                        </div>
                                    </div>
                                )
                            )}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}