"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";

interface PartnerInput {
    name: string;
    description?: string;
    logo_url?: string;
    website_url?: string;
    sponsor_level?: string;
    featured: boolean;
    active: boolean;
}

export async function createPartner(
    data: PartnerInput
) {
    const supabase =
        await createClient();

    const { error } =
        await supabase
            .from("partners")
            .insert(data);

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/partners"
    );
}

export async function updatePartner(
    id: string,
    data: PartnerInput
) {
    const supabase =
        await createClient();

    const { error } =
        await supabase
            .from("partners")
            .update(data)
            .eq("id", id);

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/partners"
    );
}

export async function deletePartner(
    id: string
) {
    const supabase =
        await createClient();

    const { error } =
        await supabase
            .from("partners")
            .delete()
            .eq("id", id);

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/partners"
    );
}