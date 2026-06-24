import type { ReactNode } from "react";

import { PublicLayout } from "@/components/layout/public-layout";

interface PublicGroupLayoutProps {
    children: ReactNode;
}

export default function PublicGroupLayout({
                                              children,
                                          }: PublicGroupLayoutProps) {
    return (
        <>
            <PublicLayout>
                {children}
            </PublicLayout>
        </>
    );
}