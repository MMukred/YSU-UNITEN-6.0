import type { SearchItem } from "@/types/search";

import { searchIndex as pages } from "@/data/search-index";
import { events } from "@/data/events";
import { announcements } from "@/data/announcements";
import { committeeMembers } from "@/data/committee";

export function buildSearchIndex(): SearchItem[] {
    const index: SearchItem[] = [...pages];

    events.forEach((event) => {
        index.push({
            id: String(event.id),
            type: "event",
            title: event.title,
            description:
                event.description ??
                event.location,
            href: `/events/${event.id}`,
            priority: 100,
            keywords: [
                event.title,
                event.location,
                event.description,
            ].filter(Boolean) as string[],
        });
    });

    announcements.forEach(
        (announcement) => {
            index.push({
                id: String(
                    announcement.id
                ),
                type: "announcement",
                title:
                announcement.title,
                description:
                announcement.summary,
                href: `/announcements/${announcement.id}`,
                priority: 90,
                keywords: [
                    announcement.title,
                    announcement.summary,
                ].filter(Boolean) as string[],
            });
        }
    );

    committeeMembers.forEach(
        (member) => {
            index.push({
                id: member.id,
                type: "leader",
                title: member.name,
                description:
                    member.bio ??
                    "عضو في الاتحاد",
                href: "/leaders",
                priority: 95,
                keywords: [
                    member.name,
                    member.bio,
                ].filter(Boolean) as string[],
            });
        }
    );

    return index.sort(
        (a, b) =>
            (b.priority ?? 0) -
            (a.priority ?? 0)
    );
}