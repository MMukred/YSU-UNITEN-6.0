import type {
    Metadata,
    Viewport,
} from "next";
import type {
    ReactNode,
} from "react";

import { AdminLayout } from "@/components/admin/layout/admin-layout";

export const metadata: Metadata = {
    title: "Admin Dashboard | YSU UNITEN",

    description:
        "YSU UNITEN Administration Panel",

    robots: {
        index: false,
        follow: false,
    },

    referrer: "no-referrer",
};

export const viewport: Viewport = {
    themeColor: "#0f2747",
};

interface Props {
    children: ReactNode;
}

/**
 * Root layout for the administration area.
 *
 * Authentication and authorization are enforced
 * by middleware before this layout is rendered.
 *
 * This component is intentionally limited to
 * layout composition.
 */
export default function AdminRootLayout({
                                            children,
                                        }: Props) {
    return (
        <AdminLayout>
            {children}
        </AdminLayout>
    );
}