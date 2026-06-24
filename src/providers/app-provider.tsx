"use client";

import type { ReactNode } from "react";

import { ThemeProvider } from "@/providers/theme-provider";
import { QueryProvider } from "@/providers/query-provider";
import { AuthProvider } from "@/providers/auth-provider";
import { SearchProvider } from "@/components/search/search-provider";

interface AppProviderProps {
    children: ReactNode;
}

export function AppProvider({
                                children,
                            }: AppProviderProps) {
    return (
        <ThemeProvider>
            <QueryProvider>
                <AuthProvider>
                    <SearchProvider>
                        {children}
                    </SearchProvider>
                </AuthProvider>
            </QueryProvider>
        </ThemeProvider>
    );
}