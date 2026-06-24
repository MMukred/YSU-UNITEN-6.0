import { notFound } from "next/navigation";

import { CategoryForm } from "@/components/admin/event-categories/category-form";

import { getCategoryById } from "@/lib/events/category-service";

interface Props {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditCategoryPage({
                                                   params,
                                               }: Props) {
    const { id } =
        await params;

    let category;

    try {
        category =
            await getCategoryById(
                id
            );
    } catch {
        notFound();
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">
                    Edit Category
                </h1>

                <p className="text-muted-foreground">
                    Update category information.
                </p>
            </div>

            <CategoryForm
                mode="edit"
                category={category}
            />
        </div>
    );
}