import { createClient } from "@/lib/supabase/server";

export async function getRecentEvents(
    limit = 5
) {
    const supabase =
        await createClient();

    const { data } =
        await supabase
            .from("events")
            .select("*")
            .order(
                "created_at",
                {
                    ascending:
                        false,
                }
            )
            .limit(limit);

    return data ?? [];
}