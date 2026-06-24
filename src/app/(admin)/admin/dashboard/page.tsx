import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboardPage() {
    const supabase =
        await createClient();

    const {
        count: membersCount,
    } = await supabase
        .from("profiles")
        .select("*", {
            count: "exact",
            head: true,
        });

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">
                    Dashboard
                </h1>

                <p className="text-muted-foreground">
                    Welcome to the YSU UNITEN
                    Administration Panel.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-xl border p-6">
                    <p className="text-sm text-muted-foreground">
                        Members
                    </p>

                    <p className="mt-2 text-3xl font-bold">
                        {membersCount ?? 0}
                    </p>
                </div>

                <div className="rounded-xl border p-6">
                    <p className="text-sm text-muted-foreground">
                        Events
                    </p>

                    <p className="mt-2 text-3xl font-bold">
                        --
                    </p>
                </div>

                <div className="rounded-xl border p-6">
                    <p className="text-sm text-muted-foreground">
                        Announcements
                    </p>

                    <p className="mt-2 text-3xl font-bold">
                        --
                    </p>
                </div>

                <div className="rounded-xl border p-6">
                    <p className="text-sm text-muted-foreground">
                        Gallery Images
                    </p>

                    <p className="mt-2 text-3xl font-bold">
                        --
                    </p>
                </div>
            </div>
        </div>
    );
}