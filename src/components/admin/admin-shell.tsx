"use client";

import { AdminSidebar } from "./admin-sidebar";

export function AdminShell({
                               children,
                           }: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen">
            <AdminSidebar />

            <main className="flex-1 p-6">
                {children}
            </main>
        </div>
    );
}