import { createClient } from "@/lib/supabase/server";

export type ActivityItem = {
    id: string;
    action: string;
    created_at: string;
    user_name?: string;
};

export async function getRecentActivity(
    limit = 10
): Promise<ActivityItem[]> {
    const supabase =
        await createClient();

    const { data, error } =
        await supabase
            .from("system_activity")
            .select("*")
            .order(
                "created_at",
                {
                    ascending:
                        false,
                }
            )
            .limit(limit);

    if (error || !data) {
        return [];
    }

    return data.map(
        (activity: any) => ({
            id: activity.id,
            action:
                activity.action ??
                "Activity",
            created_at:
            activity.created_at,
            user_name:
            activity.user_name,
        })
    );
}