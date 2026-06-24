import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Megaphone } from "lucide-react";

import { announcements } from "@/data/announcements";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { ArticleJsonLd } from "@/components/seo/article-json-ld";
interface AnnouncementDetailPageProps {
    params: Promise<{
        id: string;
    }>;
}

export async function generateMetadata({
                                           params,
                                       }: AnnouncementDetailPageProps): Promise<Metadata> {
    const { id } = await params;

    const announcement =
        announcements.find(
            (item) =>
                item.slug === id
        );

    if (!announcement) {
        return {
            title:
                "الإعلان غير موجود",
        };
    }

    return {
        title:
        announcement.title,

        description:
        announcement.summary,
    };
}

export default async function AnnouncementDetailPage({
                                                         params,
                                                     }: AnnouncementDetailPageProps) {
    const { id } = await params;

    const announcement =
        announcements.find(
            (item) =>
                item.slug === id
        );

    if (!announcement) {
        notFound();
    }

    return (
        <>
            <ArticleJsonLd article={announcement} />

            <BreadcrumbJsonLd
                items={[
                    {
                        name: "الرئيسية",
                        url: "https://ysuuniten.com",
                    },
                    {
                        name: "الإعلانات",
                        url: "https://ysuuniten.com/announcements",
                    },
                    {
                        name:
                        announcement.title,
                        url: `https://ysuuniten.com/announcements/${announcement.slug}`,
                    },
                ]}
            />

            <main>
                <section
                    className="
                        relative
                        overflow-hidden
                        bg-gradient-to-b
                        from-[#0F2747]
                        via-[#12305A]
                        to-[#07111F]
                        py-28
                    "
                >
                    <div className="container-width px-6">
                        <div
                            className="
                                mb-6
                                inline-flex
                                items-center
                                gap-2
                                rounded-full
                                bg-white/10
                                px-4
                                py-2
                                text-white
                                backdrop-blur-md
                            "
                        >
                            <Megaphone className="h-4 w-4" />
                            إعلان رسمي
                        </div>

                        <h1 className="max-w-4xl text-5xl font-bold text-white md:text-7xl">
                            {announcement.title}
                        </h1>

                        <p className="mt-8 text-white/70">
                            {
                                announcement.publishedAt
                            }
                        </p>
                    </div>
                </section>

                <section className="py-24">
                    <div className="container-width max-w-4xl px-6">
                        <div className="rounded-3xl border bg-card p-10">
                            <p
                                className="
                                    text-xl
                                    leading-9
                                    text-muted-foreground
                                "
                            >
                                {
                                    announcement.summary
                                }
                            </p>

                            <div className="mt-10 border-t pt-10">
                                <div
                                    className="
                                        prose
                                        prose-neutral
                                        dark:prose-invert
                                        max-w-none
                                    "
                                >
                                    <p>
                                        {
                                            announcement.content
                                        }
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}