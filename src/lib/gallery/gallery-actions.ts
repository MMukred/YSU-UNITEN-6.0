"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";

export async function createAlbum(
    data: {
        title: string;
        description?: string;
        cover_image?: string;
        published: boolean;
    }
) {
    const supabase =
        await createClient();

    const {
        data: { user },
    } =
        await supabase.auth.getUser();

    if (!user) {
        throw new Error(
            "Unauthorized"
        );
    }

    const { error } =
        await supabase
            .from(
                "gallery_albums"
            )
            .insert({
                ...data,
                created_by:
                user.id,
            });

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/gallery"
    );
}

export async function updateAlbum(
    id: string,
    data: {
        title: string;
        description?: string;
        cover_image?: string;
        published: boolean;
    }
) {
    const supabase =
        await createClient();

    const { error } =
        await supabase
            .from(
                "gallery_albums"
            )
            .update({
                title:
                data.title,

                description:
                data.description,

                cover_image:
                data.cover_image,

                published:
                data.published,
            })
            .eq("id", id);

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/gallery"
    );

    revalidatePath(
        `/admin/gallery/${id}`
    );
}

export async function deleteAlbum(
    id: string
) {
    const supabase =
        await createClient();

    const { error } =
        await supabase
            .from(
                "gallery_albums"
            )
            .delete()
            .eq("id", id);

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/gallery"
    );
}