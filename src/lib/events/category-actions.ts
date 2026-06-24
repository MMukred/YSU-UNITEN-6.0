"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";

export async function createCategory(
    data: {
        name: string;
        description?: string;
        color?: string;
        icon?: string;
    }
) {
    const supabase =
        await createClient();

    const { error } =
        await supabase
            .from(
                "event_categories"
            )
            .insert({
                name: data.name,
                description:
                data.description,
                color:
                data.color,
                icon:
                data.icon,
            });

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/event-categories"
    );
}

export async function deleteCategory(
    id: string
) {
    const supabase =
        await createClient();

    const { error } =
        await supabase
            .from(
                "event_categories"
            )
            .delete()
            .eq("id", id);

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/event-categories"
    );
}
export async function updateCategory(
    id: string,
    data: {
        name: string;
        description?: string;
        color?: string;
        icon?: string;
    }
) {
    const supabase =
        await createClient();

    const { error } =
        await supabase
            .from(
                "event_categories"
            )
            .update({
                name: data.name,
                description:
                data.description,
                color:
                data.color,
                icon:
                data.icon,
            })
            .eq("id", id);

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/event-categories"
    );
}