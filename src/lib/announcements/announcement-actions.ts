"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";

import {
    announcementSchema,
    type AnnouncementInput,
} from "./announcement-schema";

export async function createAnnouncement(
    input: AnnouncementInput
) {
    const validated =
        announcementSchema.parse(
            input
        );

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

    const {
        data,
        error,
    } = await supabase
        .from(
            "announcements"
        )
        .insert({
            ...validated,
            author_id:
            user.id,
        })
        .select()
        .single();

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/announcements"
    );

    return data;
}
export async function updateAnnouncement(
    id: string,
    input: AnnouncementInput
) {
    const validated =
        announcementSchema.parse(
            input
        );

    const supabase =
        await createClient();

    const {
        data,
        error,
    } = await supabase
        .from(
            "announcements"
        )
        .update(validated)
        .eq("id", id)
        .select()
        .single();

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/announcements"
    );

    return data;
}

export async function deleteAnnouncement(
    id: string
) {
    const supabase =
        await createClient();

    const { error } =
        await supabase
            .from(
                "announcements"
            )
            .delete()
            .eq("id", id);

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/announcements"
    );
}