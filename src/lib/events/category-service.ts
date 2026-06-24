import { createClient } from "@/lib/supabase/server";

export async function getCategoryById(
    id: string
) {
    const supabase =
        await createClient();

    const {
        data,
        error,
    } = await supabase
        .from(
            "event_categories"
        )
        .select("*")
        .eq("id", id)
        .single();

    if (error) {
        throw error;
    }

    return data;
}