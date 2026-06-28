import type { ReactNode } from "react";

import {
    SidebarInset,
    SidebarProvider,
} from "@/components/ui/sidebar";

import { AdminSidebar } from "./admin-sidebar";
import { AdminTopbar } from "./admin-topbar";

interface Props {
    children: ReactNode;
}

export function AdminLayout({
                                children,
                            }: Props) {
    return (
        <SidebarProvider
            defaultOpen
        >
            <AdminSidebar />

            <SidebarInset>
                <AdminTopbar />

                <main className="flex-1 overflow-auto">
                    <div className="mx-auto w-full max-w-8xl p-6 lg:p-8">
                        {children}
                    </div>
                </main>
            </SidebarInset>
        </SidebarProvider>
    );
}