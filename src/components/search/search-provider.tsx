"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";

import { CommandPalette } from "./command-palette";

interface SearchContextValue {
    open: boolean;
    openSearch: () => void;
    closeSearch: () => void;
}

const SearchContext =
    createContext<SearchContextValue | null>(null);

export function SearchProvider({
                                   children,
                               }: {
    children: React.ReactNode;
}) {
    const [open, setOpen] = useState(false);

    const openSearch = useCallback(() => {
        setOpen(true);
    }, []);

    const closeSearch = useCallback(() => {
        setOpen(false);
    }, []);

    useEffect(() => {
        const handler = (event: KeyboardEvent) => {
            const isCmdK =
                (event.metaKey || event.ctrlKey) &&
                event.key.toLowerCase() === "k";

            const isSlash =
                event.key === "/" &&
                !["INPUT", "TEXTAREA"].includes(
                    (document.activeElement?.tagName ??
                        "")
                );

            if (isCmdK || isSlash) {
                event.preventDefault();
                setOpen(true);
            }
        };

        window.addEventListener(
            "keydown",
            handler
        );

        return () => {
            window.removeEventListener(
                "keydown",
                handler
            );
        };
    }, []);

    const value = useMemo(
        () => ({
            open,
            openSearch,
            closeSearch,
        }),
        [open, openSearch, closeSearch]
    );

    return (
        <SearchContext.Provider value={value}>
            {children}

            <CommandPalette
                open={open}
                onClose={closeSearch}
            />
        </SearchContext.Provider>
    );
}

export function useSearchDialog() {
    const context = useContext(SearchContext);

    if (!context) {
        throw new Error(
            "useSearchDialog must be used inside SearchProvider"
        );
    }

    return context;
}