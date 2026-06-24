import { createClient } from "@/lib/supabase/server";

export async function getPartners() {
    const supabase =
        await createClient();

    const {
        data,
        error,
    } = await supabase
        .from("partners")
        .select("*")
        .order("name");

    if (error) {
        throw error;
    }

    return data ?? [];
}

export async function getPartnerById(
    id: string
) {
    const supabase =
        await createClient();

    const {
        data,
        error,
    } = await supabase
        .from("partners")
        .select("*")
        .eq("id", id)
        .single();

    if (error) {
        throw error;
    }

    return data;
}