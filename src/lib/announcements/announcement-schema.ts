import { z } from "zod";

export const announcementSchema =
    z.object({
        slug: z.string().min(3),

        title: z.string().min(3),

        excerpt:
            z.string().optional(),

        content:
            z.string().min(10),

        featured_image:
            z.string().optional(),

        featured:
            z.boolean(),

        published:
            z.boolean(),

        published_at:
            z.string().nullable(),
    });

export type AnnouncementInput =
    z.infer<
        typeof announcementSchema
    >;