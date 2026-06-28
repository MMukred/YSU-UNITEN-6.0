"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
    GraduationCap,
    Sparkles,
    ShieldCheck,
} from "lucide-react";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarRail,
} from "@/components/ui/sidebar";

import { Separator } from "@/components/ui/separator";

import {
    adminNavigation,
} from "./admin-navigation";

import {
    AdminNavItem,
} from "./admin-nav-item";

export function AdminSidebar() {
    const pathname =
        usePathname();

    return (
        <Sidebar
            variant="inset"
            collapsible="icon"
            className="border-r"
        >
            {/* ---------------------------------------------------------------- */}
            {/* Header                                                           */}
            {/* ---------------------------------------------------------------- */}

            <SidebarHeader className="p-3">
                <Link
                    href="/admin"
                    className="
                        group
                        flex
                        items-center
                        gap-3
                        rounded-2xl
                        border
                        bg-sidebar-accent/30
                        p-3
                        transition-all
                        duration-300
                        hover:bg-sidebar-accent
                    "
                >
                    <div
                        className="
                            flex
                            h-12
                            w-12
                            items-center
                            justify-center
                            rounded-2xl
                            bg-primary
                            text-primary-foreground
                            shadow-lg
                            transition-all
                            duration-300
                            group-hover:scale-105
                            group-hover:rotate-3
                        "
                    >
                        <GraduationCap className="h-6 w-6" />
                    </div>

                    <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                            <h2 className="truncate text-sm font-bold">
                                YSU UNITEN
                            </h2>

                            <Sparkles className="h-3.5 w-3.5 text-primary" />
                        </div>

                        <p className="truncate text-xs text-muted-foreground">
                            Administration Portal
                        </p>
                    </div>
                </Link>
            </SidebarHeader>

            <Separator />

            {/* ---------------------------------------------------------------- */}
            {/* Navigation                                                       */}
            {/* ---------------------------------------------------------------- */}

            <SidebarContent className="py-3">
                {adminNavigation.map(
                    (group) => (
                        <SidebarGroup
                            key={group.title}
                        >
                            <SidebarGroupLabel className="px-3 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                                {group.title}
                            </SidebarGroupLabel>

                            <SidebarGroupContent>
                                <SidebarMenu>
                                    {group.items.map(
                                        (
                                            item
                                        ) => (
                                            <AdminNavItem
                                                key={
                                                    item.href
                                                }
                                                item={
                                                    item
                                                }
                                            />
                                        )
                                    )}
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>
                    )
                )}

                <div className="mt-6 px-3">
                    <div
                        className="
                            rounded-2xl
                            border
                            bg-gradient-to-br
                            from-primary/10
                            via-primary/5
                            to-transparent
                            p-4
                        "
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-medium text-muted-foreground">
                                    Workspace
                                </p>

                                <h3 className="mt-1 font-semibold">
                                    YSU UNITEN
                                </h3>
                            </div>

                            <div className="rounded-xl bg-primary p-2 text-primary-foreground">
                                <ShieldCheck className="h-4 w-4" />
                            </div>
                        </div>

                        <div className="mt-5">
                            <div className="mb-2 flex items-center justify-between text-xs">
                                <span className="text-muted-foreground">
                                    Storage
                                </span>

                                <span className="font-semibold">
                                    42%
                                </span>
                            </div>

                            <div className="h-2 overflow-hidden rounded-full bg-muted">
                                <div className="h-full w-[42%] rounded-full bg-primary transition-all duration-700" />
                            </div>
                        </div>

                        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                            Production environment
                        </p>
                    </div>
                </div>
            </SidebarContent>

            {/* ---------------------------------------------------------------- */}
            {/* Footer */}
            {/* ---------------------------------------------------------------- */}

            <SidebarFooter className="border-t p-3">
                <button
                    className="
                        group
                        flex
                        w-full
                        items-center
                        gap-3
                        rounded-2xl
                        border
                        bg-sidebar-accent/30
                        p-3
                        transition-all
                        duration-200
                        hover:bg-sidebar-accent
                    "
                >
                    <div
                        className="
                            flex
                            h-11
                            w-11
                            items-center
                            justify-center
                            rounded-full
                            bg-primary
                            text-primary-foreground
                        "
                    >
                        <ShieldCheck className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1 text-left">
                        <p className="truncate text-sm font-semibold">
                            Mohammed Mukred
                        </p>

                        <p className="truncate text-xs text-muted-foreground">
                            Super Administrator
                        </p>
                    </div>
                    <div className="flex flex-col items-end">
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-background" />

                        <span className="mt-2 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                            Admin
                        </span>
                    </div>
                </button>
            </SidebarFooter>

            <SidebarRail />
        </Sidebar>
    );
}