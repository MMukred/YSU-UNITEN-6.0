import type { LucideIcon } from "lucide-react";

import {
    LayoutDashboard,
    CalendarDays,
    Megaphone,
    ImageIcon,
    FileText,
    Handshake,
    Users,
    ShieldCheck,
    UserPlus,
    Globe,
    Images,
    Settings,
    BarChart3,
    History,
} from "lucide-react";

export interface NavigationItem {
    title: string;
    href: string;
    icon: LucideIcon;
    badge?: string;
    disabled?: boolean;
}

export interface NavigationGroup {
    title: string;
    items: NavigationItem[];
}

export const navigation: NavigationGroup[] = [
    {
        title: "Overview",
        items: [
            {
                title: "Dashboard",
                href: "/admin",
                icon: LayoutDashboard,
            },
        ],
    },

    {
        title: "Content",
        items: [
            {
                title: "Events",
                href: "/admin/events",
                icon: CalendarDays,
            },

            {
                title: "Announcements",
                href: "/admin/announcements",
                icon: Megaphone,
            },

            {
                title: "Gallery",
                href: "/admin/gallery",
                icon: ImageIcon,
            },

            {
                title: "Documents",
                href: "/admin/documents",
                icon: FileText,
            },

            {
                title: "Partners",
                href: "/admin/partners",
                icon: Handshake,
            },
        ],
    },

    {
        title: "Organization",
        items: [
            {
                title: "Members",
                href: "/admin/members",
                icon: Users,
            },

            {
                title: "Committee",
                href: "/admin/committee",
                icon: ShieldCheck,
            },

            {
                title: "Applications",
                href: "/admin/applications",
                icon: UserPlus,
            },
        ],
    },

    {
        title: "Website",
        items: [
            {
                title: "Homepage",
                href: "/admin/homepage",
                icon: Globe,
            },

            {
                title: "Media Library",
                href: "/admin/media",
                icon: Images,
            },

            {
                title: "Settings",
                href: "/admin/settings",
                icon: Settings,
            },
        ],
    },

    {
        title: "System",
        items: [
            {
                title: "Analytics",
                href: "/admin/analytics",
                icon: BarChart3,
            },

            {
                title: "Audit Logs",
                href: "/admin/audit-logs",
                icon: History,
            },
        ],
    },
];