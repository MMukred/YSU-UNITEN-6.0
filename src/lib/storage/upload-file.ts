"use server";

import { createClient } from "@/lib/supabase/server";

export async function uploadFile(
    bucket: string,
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
            .from(bucket)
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
            .from(bucket)
            .getPublicUrl(
                fileName
            );

    return data.publicUrl;
}