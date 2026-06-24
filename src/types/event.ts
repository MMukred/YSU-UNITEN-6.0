export interface Event {
    id: string;

    slug: string;

    title: string;

    description: string;

    shortDescription: string;

    location: string;

    startDate: string;

    endDate: string;

    imageUrl: string;

    isFeatured: boolean;

    isPublished: boolean;

    tags: string[];

    seoTitle?: string;

    seoDescription?: string;

    createdAt?: string;

    updatedAt?: string;
}