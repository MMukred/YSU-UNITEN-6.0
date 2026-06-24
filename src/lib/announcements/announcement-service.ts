import { createClient } from "@/lib/supabase/server";

export async function getAnnouncements() {
    const supabase =
        await createClient();

    const {
        data,
        error,
    } = await supabase
        .from(
            "announcements"
        )
        .select("*")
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

export async function getAnnouncementById(
    id: string
) {
    const supabase =
        await createClient();

    const {
        data,
        error,
    } = await supabase
        .from(
            "announcements"
        )
        .select("*")
        .eq("id", id)
        .single();

    if (error) {
        throw error;
    }

    return data;
}

export async function getPublishedAnnouncements() {
    const supabase =
        await createClient();

    const {
        data,
        error,
    } = await supabase
        .from(
            "announcements"
        )
        .select("*")
        .eq(
            "published",
            true
        )
        .order(
            "published_at",
            {
                ascending: false,
            }
        );

    if (error) {
        throw error;
    }

    return data ?? [];
}

export async function getFeaturedAnnouncements() {
    const supabase =
        await createClient();

    const {
        data,
        error,
    } = await supabase
        .from(
            "announcements"
        )
        .select("*")
        .eq(
            "featured",
            true
        )
        .eq(
            "published",
            true
        )
        .order(
            "published_at",
            {
                ascending: false,
            }
        );

    if (error) {
        throw error;
    }

    return data ?? [];
}

export async function getAnnouncementStats() {
    const supabase =
        await createClient();

    const [
        total,
        published,
        featured,
    ] = await Promise.all([
        supabase
            .from(
                "announcements"
            )
            .select("*", {
                count: "exact",
                head: true,
            }),

        supabase
            .from(
                "announcements"
            )
            .select("*", {
                count: "exact",
                head: true,
            })
            .eq(
                "published",
                true
            ),

        supabase
            .from(
                "announcements"
            )
            .select("*", {
                count: "exact",
                head: true,
            })
            .eq(
                "featured",
                true
            ),
    ]);

    return {
        total:
            total.count ?? 0,

        published:
            published.count ?? 0,

        featured:
            featured.count ?? 0,
    };
}