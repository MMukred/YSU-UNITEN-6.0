import { createClient } from "@/lib/supabase/server";

export async function getEvents() {
    const supabase =
        await createClient();

    const { data, error } =
        await supabase
            .from("events")
            .select(`
                *,
                event_categories (
                    id,
                    name,
                    color,
                    icon
                )
            `)
            .order(
                "event_start",
                {
                    ascending: false,
                }
            );

    if (error) {
        throw error;
    }

    return data ?? [];
}

export async function getEventById(
    id: string
) {
    const supabase =
        await createClient();

    const { data, error } =
        await supabase
            .from("events")
            .select(`
                *,
                event_categories (
                    id,
                    name,
                    color,
                    icon
                )
            `)
            .eq("id", id)
            .single();

    if (error) {
        throw error;
    }

    return data;
}

export async function getFeaturedEvents(
    limit = 5
) {
    const supabase =
        await createClient();

    const { data, error } =
        await supabase
            .from("events")
            .select(`
                *,
                event_categories (
                    id,
                    name,
                    color,
                    icon
                )
            `)
            .eq(
                "featured",
                true
            )
            .eq(
                "status",
                "published"
            )
            .order(
                "event_start",
                {
                    ascending: true,
                }
            )
            .limit(limit);

    if (error) {
        throw error;
    }

    return data ?? [];
}

export async function getUpcomingEvents(
    limit = 10
) {
    const supabase =
        await createClient();

    const { data, error } =
        await supabase
            .from("events")
            .select(`
                *,
                event_categories (
                    id,
                    name,
                    color,
                    icon
                )
            `)
            .gte(
                "event_start",
                new Date().toISOString()
            )
            .eq(
                "status",
                "published"
            )
            .order(
                "event_start",
                {
                    ascending: true,
                }
            )
            .limit(limit);

    if (error) {
        throw error;
    }

    return data ?? [];
}

export async function getPublishedEvents() {
    const supabase =
        await createClient();

    const { data, error } =
        await supabase
            .from("events")
            .select(`
                *,
                event_categories (
                    id,
                    name,
                    color,
                    icon
                )
            `)
            .eq(
                "status",
                "published"
            )
            .order(
                "event_start",
                {
                    ascending: false,
                }
            );

    if (error) {
        throw error;
    }

    return data ?? [];
}

export async function searchEvents(
    query: string
) {
    const supabase =
        await createClient();

    const { data, error } =
        await supabase
            .from("events")
            .select(`
                *,
                event_categories (
                    id,
                    name,
                    color,
                    icon
                )
            `)
            .or(
                `title.ilike.%${query}%,description.ilike.%${query}%,location.ilike.%${query}%`
            )
            .order(
                "event_start",
                {
                    ascending: false,
                }
            );

    if (error) {
        throw error;
    }

    return data ?? [];
}

export async function getEventsByCategory(
    categoryId: string
) {
    const supabase =
        await createClient();

    const { data, error } =
        await supabase
            .from("events")
            .select(`
                *,
                event_categories (
                    id,
                    name,
                    color,
                    icon
                )
            `)
            .eq(
                "category_id",
                categoryId
            )
            .order(
                "event_start",
                {
                    ascending: false,
                }
            );

    if (error) {
        throw error;
    }

    return data ?? [];
}

export async function getEventCategories() {
    const supabase =
        await createClient();

    const { data, error } =
        await supabase
            .from(
                "event_categories"
            )
            .select("*")
            .order("name");

    if (error) {
        throw error;
    }

    return data ?? [];
}

export async function getEventStats() {
    const supabase =
        await createClient();

    const [
        total,
        published,
        featured,
        upcoming,
    ] = await Promise.all([
        supabase
            .from("events")
            .select("*", {
                count: "exact",
                head: true,
            }),

        supabase
            .from("events")
            .select("*", {
                count: "exact",
                head: true,
            })
            .eq(
                "status",
                "published"
            ),

        supabase
            .from("events")
            .select("*", {
                count: "exact",
                head: true,
            })
            .eq(
                "featured",
                true
            ),

        supabase
            .from("events")
            .select("*", {
                count: "exact",
                head: true,
            })
            .gte(
                "event_start",
                new Date().toISOString()
            ),
    ]);

    return {
        total:
            total.count ?? 0,

        published:
            published.count ?? 0,

        featured:
            featured.count ?? 0,

        upcoming:
            upcoming.count ?? 0,
    };
}