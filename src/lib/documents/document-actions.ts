"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";

interface DocumentInput {
    category_id: string;
    title: string;
    description?: string;
    file_url?: string;
    file_size?: number;
    visibility: string;
    published: boolean;
}

export async function createDocument(
    data: DocumentInput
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
            .from("documents")
            .insert({
                ...data,
                created_by:
                user.id,
            });

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/documents"
    );
}

export async function updateDocument(
    id: string,
    data: DocumentInput
) {
    const supabase =
        await createClient();

    const { error } =
        await supabase
            .from("documents")
            .update(data)
            .eq("id", id);

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/documents"
    );
}

export async function deleteDocument(
    id: string
) {
    const supabase =
        await createClient();

    const { error } =
        await supabase
            .from("documents")
            .delete()
            .eq("id", id);

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/documents"
    );
}