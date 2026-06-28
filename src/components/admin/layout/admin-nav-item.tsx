"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { AdminNavigationItem } from "./admin-navigation";

import {
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";

import { Badge } from "@/components/ui/badge";

import { cn } from "@/lib/utils";

interface Props {
    item: AdminNavigationItem;
}

export function AdminNavItem({
                                 item,
                             }: Props) {
    const pathname =
        usePathname();

    const isActive =
        pathname === item.href ||
        (item.href !== "/admin" &&
            pathname.startsWith(item.href));

    const Icon = item.icon;

    return (
        <SidebarMenuItem>
            <SidebarMenuButton
                asChild
                isActive={isActive}
                tooltip={item.title}
                className={cn(
                    "mx-2 rounded-xl transition-all duration-200",
                    isActive &&
                    "bg-primary text-primary-foreground shadow-md"
                )}
            >
                <Link
                    href={item.href}
                    className="flex w-full items-center gap-3"
                >
                    <Icon className="h-4 w-4 shrink-0" />

                    <span className="flex-1 truncate">
                        {item.title}
                    </span>

                    {item.badge && (
                        <Badge
                            variant="secondary"
                            className="rounded-full"
                        >
                            {item.badge}
                        </Badge>
                    )}
                </Link>
            </SidebarMenuButton>
        </SidebarMenuItem>
    );
}