"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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

import { adminNavigation } from "./admin-navigation";
import { AdminNavItem } from "./admin-nav-item";

import {
    GraduationCap,
    ShieldCheck,
} from "lucide-react";

export function AdminSidebar() {
    const pathname =
        usePathname();

    return (
        <Sidebar
            collapsible="icon"
            variant="sidebar"
        >
            <SidebarHeader className="border-b">
                <Link
                    href="/admin"
                    className="flex items-center gap-3 px-2 py-3"
                >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow">
                        <GraduationCap className="h-6 w-6" />
                    </div>

                    <div className="flex flex-col">
                        <span className="text-sm font-bold leading-none">
                            YSU UNITEN
                        </span>

                        <span className="mt-1 text-xs text-muted-foreground">
                            Admin Portal
                        </span>
                    </div>
                </Link>
            </SidebarHeader>

            <SidebarContent className="py-4">
                {adminNavigation.map(
                    (group) => (
                        <SidebarGroup
                            key={group.title}
                        >
                            <SidebarGroupLabel>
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
            </SidebarContent>

            <SidebarFooter className="border-t">
                <div className="rounded-xl border bg-muted/40 p-3">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                            <ShieldCheck className="h-5 w-5" />
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold">
                                Administrator
                            </p>

                            <p className="truncate text-xs text-muted-foreground">
                                YSU UNITEN
                            </p>
                        </div>
                    </div>
                </div>
            </SidebarFooter>

            <SidebarRail />
        </Sidebar>
    );
}