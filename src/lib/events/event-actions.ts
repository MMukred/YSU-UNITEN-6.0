"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";

import {
    createEventSchema,
    type CreateEventInput,
} from "./event-schema";

export async function createEvent(
    input: CreateEventInput
) {
    const validated =
        createEventSchema.parse(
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
        .from("events")
        .insert({
            title:
            validated.title,

            slug:
            validated.slug,

            excerpt:
            validated.excerpt,

            cover_image:
            validated.cover_image,

            description:
            validated.description,

            category_id:
            validated.category_id,

            location:
            validated.location,

            capacity:
            validated.capacity,

            registration_required:
            validated.registration_required,

            registration_open:
            validated.registration_open,

            registration_close:
            validated.registration_close,

            event_start:
            validated.event_start,

            event_end:
            validated.event_end,

            featured:
            validated.featured,

            attendance_qr_enabled:
            validated.attendance_qr_enabled,

            certificates_enabled:
            validated.certificates_enabled,

            status:
            validated.status,

            created_by:
            user.id,
        })
        .select()
        .single();

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/events"
    );

    return data;
}

export async function updateEvent(
    id: string,
    input: CreateEventInput
) {
    const validated =
        createEventSchema.parse(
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
        .from("events")
        .update({
            title:
            validated.title,

            slug:
            validated.slug,

            excerpt:
            validated.excerpt,

            cover_image:
            validated.cover_image,

            description:
            validated.description,

            category_id:
            validated.category_id,

            location:
            validated.location,

            capacity:
            validated.capacity,

            registration_required:
            validated.registration_required,

            registration_open:
            validated.registration_open,

            registration_close:
            validated.registration_close,

            event_start:
            validated.event_start,

            event_end:
            validated.event_end,

            featured:
            validated.featured,

            attendance_qr_enabled:
            validated.attendance_qr_enabled,

            certificates_enabled:
            validated.certificates_enabled,

            status:
            validated.status,

            updated_at:
                new Date().toISOString(),
        })
        .eq("id", id)
        .select()
        .single();

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/events"
    );

    revalidatePath(
        `/admin/events/${id}`
    );

    revalidatePath(
        `/admin/events/${id}/edit`
    );

    return data;
}

export async function deleteEvent(
    id: string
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
            .from("events")
            .delete()
            .eq("id", id);

    if (error) {
        throw error;
    }

    revalidatePath(
        "/admin/events"
    );

    return true;
}