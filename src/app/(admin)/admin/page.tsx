import {
    CalendarDays,
    FileText,
    Handshake,
    ImageIcon,
    Megaphone,
    Users,
    ArrowRight,
} from "lucide-react";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

const stats = [
    {
        title: "Members",
        value: "0",
        icon: Users,
    },
    {
        title: "Events",
        value: "0",
        icon: CalendarDays,
    },
    {
        title: "Announcements",
        value: "0",
        icon: Megaphone,
    },
    {
        title: "Gallery",
        value: "0",
        icon: ImageIcon,
    },
];

const actions = [
    {
        title: "Create Event",
        href: "/admin/events/new",
        icon: CalendarDays,
    },
    {
        title: "New Announcement",
        href: "/admin/announcements/new",
        icon: Megaphone,
    },
    {
        title: "Upload Document",
        href: "/admin/documents/new",
        icon: FileText,
    },
    {
        title: "New Partner",
        href: "/admin/partners/new",
        icon: Handshake,
    },
];

export default function AdminDashboardPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-bold tracking-tight">
                        Dashboard
                    </h1>

                    <p className="mt-2 text-muted-foreground">
                        Welcome back to the
                        YSU UNITEN Admin
                        Portal.
                    </p>
                </div>

                <Button>
                    Admin Panel
                </Button>
            </div>

            <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {stats.map(
                    (stat) => {
                        const Icon =
                            stat.icon;

                        return (
                            <Card
                                key={
                                    stat.title
                                }
                            >
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">
                                        {
                                            stat.title
                                        }
                                    </CardTitle>

                                    <Icon className="h-5 w-5 text-muted-foreground" />
                                </CardHeader>

                                <CardContent>
                                    <div className="text-3xl font-bold">
                                        {
                                            stat.value
                                        }
                                    </div>

                                    <p className="mt-1 text-xs text-muted-foreground">
                                        Live data
                                        coming
                                        soon
                                    </p>
                                </CardContent>
                            </Card>
                        );
                    }
                )}
            </section>

            <div className="grid gap-6 lg:grid-cols-3">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>
                            Quick
                            Actions
                        </CardTitle>

                        <CardDescription>
                            Frequently
                            used
                            shortcuts.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="grid gap-4 sm:grid-cols-2">
                        {actions.map(
                            (
                                action
                            ) => {
                                const Icon =
                                    action.icon;

                                return (
                                    <Link
                                        key={
                                            action.title
                                        }
                                        href={
                                            action.href
                                        }
                                        className="group rounded-xl border p-5 transition hover:border-primary hover:bg-muted/50"
                                    >
                                        <div className="flex items-center justify-between">
                                            <Icon className="h-6 w-6 text-primary" />

                                            <ArrowRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
                                        </div>

                                        <h3 className="mt-6 font-semibold">
                                            {
                                                action.title
                                            }
                                        </h3>
                                    </Link>
                                );
                            }
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>
                            Recent
                            Activity
                        </CardTitle>

                        <CardDescription>
                            Activity
                            feed will
                            appear
                            here.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <div className="flex h-64 items-center justify-center rounded-xl border border-dashed">
                            <span className="text-sm text-muted-foreground">
                                No recent
                                activity
                            </span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>
                        Analytics
                    </CardTitle>

                    <CardDescription>
                        Charts will be
                        connected
                        during the
                        analytics
                        phase.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <div className="flex h-80 items-center justify-center rounded-xl border border-dashed">
                        <span className="text-muted-foreground">
                            Analytics
                            Dashboard
                        </span>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}