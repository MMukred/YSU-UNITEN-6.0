import { createClient } from "@/lib/supabase/server";

export async function getDocuments() {
    const supabase =
        await createClient();

    const {
        data,
        error,
    } = await supabase
        .from("documents")
        .select(`
            *,
            category:document_categories(*)
        `)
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

export async function getDocumentById(
    id: string
) {
    const supabase =
        await createClient();

    const {
        data,
        error,
    } = await supabase
        .from("documents")
        .select("*")
        .eq("id", id)
        .single();

    if (error) {
        throw error;
    }

    return data;
}

export async function getDocumentCategories() {
    const supabase =
        await createClient();

    const {
        data,
        error,
    } = await supabase
        .from(
            "document_categories"
        )
        .select("*")
        .order("name");

    if (error) {
        throw error;
    }

    return data ?? [];
}