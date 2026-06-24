"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";

export async function addPhotoToAlbum(
    albumId: string,
    imageUrl: string,
    caption?: string
) {
    const supabase =
        await createClient();

    const {
        data: lastPhoto,
    } = await supabase
        .from("gallery_items")
        .select("display_order")
        .eq(
            "album_id",
            albumId
        )
        .order(
            "display_order",
            {
                ascending: false,
            }
        )
        .limit(1)
        .maybeSingle();

    const nextOrder =
        (lastPhoto?.display_order ??
            0) + 1;

    const { error } =
        await supabase
            .from("gallery_items")
            .insert({
                album_id:
                albumId,
                image_url:
                imageUrl,
                caption,
                display_order:
                nextOrder,
            });

    if (error) {
        throw error;
    }

    revalidatePath(
        `/admin/gallery/${albumId}`
    );
}

export async function updatePhotoCaption(
    id: string,
    caption: string
) {
    const supabase =
        await createClient();

    const { error } =
        await supabase
            .from(
                "gallery_items"
            )
            .update({
                caption,
            })
            .eq("id", id);

    if (error) {
        throw error;
    }
}

export async function deletePhoto(
    id: string,
    albumId: string
) {
    const supabase =
        await createClient();

    const { error } =
        await supabase
            .from(
                "gallery_items"
            )
            .delete()
            .eq("id", id);

    if (error) {
        throw error;
    }

    revalidatePath(
        `/admin/gallery/${albumId}`
    );
}