import { notFound } from "next/navigation";

import { AlbumForm } from "@/components/admin/gallery/album-form";

import { getAlbumById } from "@/lib/gallery/gallery-service";

interface Props {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditAlbumPage({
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
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">
                    Edit Album
                </h1>

                <p className="text-muted-foreground">
                    Update album information.
                </p>
            </div>

            <AlbumForm
                mode="edit"
                album={album}
            />
        </div>
    );
}