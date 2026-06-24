import { AlbumForm } from "@/components/admin/gallery/album-form";

export default function NewGalleryAlbumPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">
                    Create Album
                </h1>

                <p className="text-muted-foreground">
                    Create a new gallery album.
                </p>
            </div>

            <AlbumForm
                mode="create"
            />
        </div>
    );
}