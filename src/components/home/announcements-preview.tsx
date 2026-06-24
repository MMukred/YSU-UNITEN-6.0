import Link from "next/link";
import {
    Megaphone,
    ArrowLeft,
    Pin,
} from "lucide-react";

import { announcements } from "@/data/announcements";
import { Button } from "@/components/ui/button";

export function AnnouncementsPreview() {
    const latestAnnouncements =
        announcements
            .filter(
                (announcement) =>
                    announcement.isPublished
            )
            .slice(0, 4);

    return (
        <section className="py-24">
            <div className="container-width px-6">
                <div className="mb-12 text-center">
                    <h2 className="text-4xl font-bold">
                        آخر الإعلانات
                    </h2>

                    <p className="mt-4 text-muted-foreground">
                        تابع أحدث الأخبار
                        والإعلانات الرسمية
                    </p>
                </div>

                <div className="space-y-4">
                    {latestAnnouncements.map(
                        (announcement) => (
                            <Link
                                key={
                                    announcement.id
                                }
                                href={`/announcements/${announcement.slug}`}
                                className="
                  group
                  flex
                  items-center
                  justify-between
                  rounded-3xl
                  border
                  bg-card
                  p-6
                  transition-all
                  hover:-translate-y-1
                  hover:shadow-xl
                "
                            >
                                <div className="flex items-center gap-4">
                                    <div
                                        className="
                      rounded-2xl
                      bg-[#C9A227]/10
                      p-3
                    "
                                    >
                                        <Megaphone
                                            className="
                        h-5 w-5
                        text-[#C9A227]
                      "
                                        />
                                    </div>

                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3
                                                className="
                          font-semibold
                          transition-colors
                          group-hover:text-[#C9A227]
                        "
                                            >
                                                {
                                                    announcement.title
                                                }
                                            </h3>

                                            {announcement.isPinned && (
                                                <Pin className="h-3.5 w-3.5 text-[#C9A227]" />
                                            )}
                                        </div>

                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {
                                                announcement.summary
                                            }
                                        </p>

                                        <p className="mt-2 text-xs text-muted-foreground">
                                            {
                                                announcement.publishedAt
                                            }
                                        </p>
                                    </div>
                                </div>

                                <ArrowLeft
                                    className="
                    h-5 w-5
                    text-muted-foreground
                    transition-all
                    group-hover:translate-x-1
                    group-hover:text-[#C9A227]
                  "
                                />
                            </Link>
                        )
                    )}
                </div>

                <div className="mt-10 text-center">
                    <Button asChild>
                        <Link href="/announcements">
                            جميع الإعلانات
                            <ArrowLeft className="mr-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}