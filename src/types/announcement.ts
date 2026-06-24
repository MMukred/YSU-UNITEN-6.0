export interface Announcement {
    id: string;

    slug: string;

    title: string;

    summary: string;

    content: string;

    publishedAt: string;

    isPinned: boolean;

    isPublished: boolean;

    tags: string[];

    seoTitle?: string;

    seoDescription?: string;

    featuredImage?: string;

    createdAt?: string;

    updatedAt?: string;
}