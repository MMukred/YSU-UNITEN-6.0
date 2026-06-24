import { createClient } from "@/lib/supabase/server";

export async function getAlbums() {
    const supabase =
        await createClient();

    const {
        data,
        error,
    } = await supabase
        .from(
            "gallery_albums"
        )
        .select("*")
        .order(
            "created_at",
            {
                ascending: false,
            }
        );

    if (error) {
        throw error;
    }

    return data ?? [];
}

export async function getAlbumById(
    id: string
) {
    const supabase =
        await createClient();

    const {
        data,
        error,
    } = await supabase
        .from(
            "gallery_albums"
        )
        .select("*")
        .eq("id", id)
        .single();

    if (error) {
        throw error;
    }

    return data;
}

export async function getAlbumItems(
    albumId: string
) {
    const supabase =
        await createClient();

    const {
        data,
        error,
    } = await supabase
        .from(
            "gallery_items"
        )
        .select("*")
        .eq(
            "album_id",
            albumId
        )
        .order(
            "display_order",
            {
                ascending: true,
            }
        );

    if (error) {
        throw error;
    }

    return data ?? [];
}