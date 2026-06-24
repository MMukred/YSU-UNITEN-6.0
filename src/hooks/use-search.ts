"use client";

import { useMemo } from "react";
import Fuse from "fuse.js";

import type { SearchItem } from "@/types/search";
import { buildSearchIndex } from "@/lib/build-search-index";

export function useSearch(
    query: string
): SearchItem[] {
    return useMemo(() => {
        const searchIndex =
            buildSearchIndex();

        const fuse = new Fuse(
            searchIndex,
            {
                includeScore: true,
                threshold: 0.45,
                ignoreLocation: true,
                findAllMatches: true,
                useExtendedSearch: true,
                minMatchCharLength: 1,
                keys: [
                    {
                        name: "title",
                        weight: 0.6,
                    },
                    {
                        name: "description",
                        weight: 0.2,
                    },
                    {
                        name: "keywords",
                        weight: 0.2,
                    },
                ],
            }
        );

        if (!query.trim()) {
            return searchIndex
                .sort(
                    (a, b) =>
                        (b.priority ?? 0) -
                        (a.priority ?? 0)
                )
                .slice(0, 10);
        }

        return fuse
            .search(query)
            .map((r) => r.item)
            .slice(0, 20);
    }, [query]);
}