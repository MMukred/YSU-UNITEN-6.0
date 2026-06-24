"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
    LayoutDashboard,
    Calendar,
    Megaphone,
    Users,
    ImageIcon,
    FileText,
    Settings,
    Shield,
} from "lucide-react";

import { useAuth } from "@/providers/auth-provider";

const items = [
    {
        href: "/dashboard",
        label: "Dashboard",
        icon: LayoutDashboard,
    },
    {
        href: "/events",
        label: "Events",
        icon: Calendar,
    },
    {
        href: "/announcements",
        label: "Announcements",
        icon: Megaphone,
    },
    {
        href: "/members",
        label: "Members",
        icon: Users,
    },
    {
        href: "/gallery",
        label: "Gallery",
        icon: ImageIcon,
    },
    {
        href: "/documents",
        label: "Documents",
        icon: FileText,
    },
];

const superAdminItems = [
    {
        href: "/roles",
        label: "Roles",
        icon: Shield,
    },
    {
        href: "/settings",
        label: "Settings",
        icon: Settings,
    },
];

export function AdminSidebar() {
    const pathname =
        usePathname();

    const {
        isSuperAdmin,
    } = useAuth();

    return (
        <aside className="w-64 border-r bg-card">
            <div className="p-6">
                <h2 className="text-lg font-bold">
                    YSU Admin
                </h2>
            </div>

            <nav className="space-y-1 px-3">
                {items.map(
                    (item) => {
                        const Icon =
                            item.icon;

                        return (
                            <Link
                                key={
                                    item.href
                                }
                                href={
                                    item.href
                                }
                                className={`flex items-center gap-3 rounded-lg px-3 py-2 transition ${
                                    pathname ===
                                    item.href
                                        ? "bg-primary text-primary-foreground"
                                        : "hover:bg-muted"
                                }`}
                            >
                                <Icon className="h-4 w-4" />
                                {
                                    item.label
                                }
                            </Link>
                        );
                    }
                )}

                {isSuperAdmin &&
                    superAdminItems.map(
                        (item) => {
                            const Icon =
                                item.icon;

                            return (
                                <Link
                                    key={
                                        item.href
                                    }
                                    href={
                                        item.href
                                    }
                                    className={`flex items-center gap-3 rounded-lg px-3 py-2 transition ${
                                        pathname ===
                                        item.href
                                            ? "bg-primary text-primary-foreground"
                                            : "hover:bg-muted"
                                    }`}
                                >
                                    <Icon className="h-4 w-4" />
                                    {
                                        item.label
                                    }
                                </Link>
                            );
                        }
                    )}
            </nav>
        </aside>
    );
}