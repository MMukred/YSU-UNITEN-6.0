import { notFound } from "next/navigation";

import { PhotoUploadForm } from "@/components/admin/gallery/photo-upload-form";

import { getAlbumById } from "@/lib/gallery/gallery-service";

interface Props {
    params: Promise<{
        id: string;
    }>;
}

export default async function UploadPhotoPage({
                                                  params,
                                              }: Props) {
    const { id } =
        await params;

    let album;

    try {
        album =
            await getAlbumById(
                id
            );
    } catch {
        notFound();
    }

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            <div>
                <h1 className="text-3xl font-bold">
                    Upload Photos
                </h1>

                <p className="text-muted-foreground">
                    Add photos to{" "}
                    <span className="font-medium">
                        {album.title}
                    </span>
                </p>
            </div>

            {album.cover_image && (
                <div className="overflow-hidden rounded-3xl border">
                    <img
                        src={
                            album.cover_image
                        }
                        alt={
                            album.title
                        }
                        className="h-64 w-full object-cover"
                    />
                </div>
            )}

            <PhotoUploadForm
                albumId={id}
            />
        </div>
    );
}