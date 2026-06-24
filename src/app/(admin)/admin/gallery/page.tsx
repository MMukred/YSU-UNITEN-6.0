import Link from "next/link";

import { Button } from "@/components/ui/button";

import { getAlbums } from "@/lib/gallery/gallery-service";

export default async function GalleryPage() {
    const albums =
        await getAlbums();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">
                        Gallery
                    </h1>

                    <p className="text-muted-foreground">
                        Manage gallery albums and photos.
                    </p>
                </div>

                <Button asChild>
                    <Link href="/admin/gallery/new">
                        Create Album
                    </Link>
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {albums.length === 0 ? (
                    <div className="col-span-full rounded-2xl border border-dashed p-10 text-center">
                        <h3 className="text-lg font-semibold">
                            No Albums Found
                        </h3>

                        <p className="mt-2 text-muted-foreground">
                            Create your first gallery album.
                        </p>
                    </div>
                ) : (
                    albums.map(
                        (album) => (
                            <div
                                key={
                                    album.id
                                }
                                className="overflow-hidden rounded-3xl border"
                            >
                                {album.cover_image ? (
                                    <img
                                        src={
                                            album.cover_image
                                        }
                                        alt={
                                            album.title
                                        }
                                        className="h-52 w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-52 items-center justify-center bg-muted">
                                        No Cover
                                    </div>
                                )}

                                <div className="p-5">
                                    <h3 className="font-semibold">
                                        {
                                            album.title
                                        }
                                    </h3>

                                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                                        {album.description ||
                                            "No description"}
                                    </p>

                                    <div className="mt-4 flex items-center justify-between">
                                        <span
                                            className={`rounded-full px-2 py-1 text-xs ${
                                                album.published
                                                    ? "bg-green-500/10 text-green-600"
                                                    : "bg-muted"
                                            }`}
                                        >
                                            {album.published
                                                ? "Published"
                                                : "Draft"}
                                        </span>

                                        <Button
                                            asChild
                                            size="sm"
                                            variant="outline"
                                        >
                                            <Link
                                                href={`/admin/gallery/${album.id}`}
                                            >
                                                Manage
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )
                    )
                )}
            </div>
        </div>
    );
}