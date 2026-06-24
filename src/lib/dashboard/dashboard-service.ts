import { createClient } from "@/lib/supabase/server";

export type DashboardStats = {
    members: number;
    events: number;
    announcements: number;
    documents: number;
    galleryItems: number;
    committeeApplications: number;
};

export async function getDashboardStats(): Promise<DashboardStats> {
    const supabase =
        await createClient();

    const [
        members,
        events,
        announcements,
        documents,
        galleryItems,
        committeeApplications,
    ] = await Promise.all([
        supabase
            .from("profiles")
            .select("*", {
                count: "exact",
                head: true,
            }),

        supabase
            .from("events")
            .select("*", {
                count: "exact",
                head: true,
            }),

        supabase
            .from("announcements")
            .select("*", {
                count: "exact",
                head: true,
            }),

        supabase
            .from("documents")
            .select("*", {
                count: "exact",
                head: true,
            }),

        supabase
            .from("gallery_items")
            .select("*", {
                count: "exact",
                head: true,
            }),

        supabase
            .from(
                "committee_applications"
            )
            .select("*", {
                count: "exact",
                head: true,
            }),
    ]);

    return {
        members:
            members.count ?? 0,

        events:
            events.count ?? 0,

        announcements:
            announcements.count ?? 0,

        documents:
            documents.count ?? 0,

        galleryItems:
            galleryItems.count ?? 0,

        committeeApplications:
            committeeApplications.count ??
            0,
    };
}