export type SearchItemType =
    | "event"
    | "announcement"
    | "leader"
    | "page";

export interface SearchItem {
    id: string;
    type: SearchItemType;
    title: string;
    description?: string;
    href: string;
    keywords?: string[];
    priority?: number;
}