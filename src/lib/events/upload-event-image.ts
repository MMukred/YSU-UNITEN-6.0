"use server";

import { createClient } from "@/lib/supabase/server";

export async function uploadEventImage(
    file: File
) {
    const supabase =
        await createClient();

    const extension =
        file.name
            .split(".")
            .pop();

    const fileName =
        `${crypto.randomUUID()}.${extension}`;

    const { error } =
        await supabase.storage
            .from("events")
            .upload(
                fileName,
                file,
                {
                    upsert: false,
                }
            );

    if (error) {
        throw error;
    }

    const { data } =
        supabase.storage
            .from("events")
            .getPublicUrl(
                fileName
            );

    return data.publicUrl;
}