import type { ReactNode } from "react";

import { Footer } from "./footer";
import { Navbar } from "./navbar";

interface PublicLayoutProps {
    children: ReactNode;
}

export function PublicLayout({
                                 children,
                             }: PublicLayoutProps) {
    return (
        <div
            className="
                flex
                min-h-screen
                flex-col
                bg-background
                text-foreground
            "
        >
            <Navbar />

            <main
                id="main-content"
                role="main"
                className="
                    flex-1
                    focus:outline-none
                "
                tabIndex={-1}
            >
                {children}
            </main>

            <Footer />
        </div>
    );
}