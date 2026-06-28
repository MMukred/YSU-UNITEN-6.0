"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";

interface CategoryInput {
    name: string;
    description?: string;
}

export async function createDocumentCategory(
    data: CategoryInput
) {
    const supabase =
        await createClient();

    const { error } =
        await supabase
            .from(
                "document_categories"
            )
            .insert(data);

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/document-categories"
    );
}

export async function updateDocumentCategory(
    id: string,
    data: CategoryInput
) {
    const supabase =
        await createClient();

    const { error } =
        await supabase
            .from(
                "document_categories"
            )
            .update(data)
            .eq("id", id);

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/document-categories"
    );
}

export async function deleteDocumentCategory(
    id: string
) {
    const supabase =
        await createClient();

    const { error } =
        await supabase
            .from(
                "document_categories"
            )
            .delete()
            .eq("id", id);

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/document-categories"
    );
}