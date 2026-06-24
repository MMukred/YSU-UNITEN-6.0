import { z } from "zod";

export const createEventSchema =
    z.object({
        title: z.string().min(3),
        slug: z.string().min(3),

        excerpt:
            z.string().optional(),

        cover_image:
            z.string().optional(),

        description:
            z.string().min(10),

        category_id:
            z.string().uuid(),

        location:
            z.string().optional(),

        capacity:
            z.number().nullable(),

        registration_required:
            z.boolean(),

        registration_open:
            z.string().nullable(),

        registration_close:
            z.string().nullable(),

        event_start:
            z.string(),


        event_end:
            z.string(),

        featured:
            z.boolean(),

        attendance_qr_enabled:
            z.boolean(),

        certificates_enabled:
            z.boolean(),

        status: z.enum([
            "draft",
            "published",
            "archived",
        ]),
    });

export type CreateEventInput =
    z.infer<
        typeof createEventSchema
    >;