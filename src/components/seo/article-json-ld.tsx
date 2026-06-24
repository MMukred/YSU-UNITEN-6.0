import type { Announcement } from "@/types/announcement";

interface ArticleJsonLdProps {
    article: Announcement;
}

export function ArticleJsonLd({
                                  article,
                              }: ArticleJsonLdProps) {
    const jsonLd = {
        "@context":
            "https://schema.org",

        "@type":
            "Article",

        headline:
        article.title,

        description:
        article.summary,

        datePublished:
        article.publishedAt,

        author: {
            "@type":
                "Organization",

            name:
                "YSU UNITEN",
        },

        publisher: {
            "@type":
                "Organization",

            name:
                "YSU UNITEN",
        },
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html:
                    JSON.stringify(
                        jsonLd
                    ),
            }}
        />
    );
}