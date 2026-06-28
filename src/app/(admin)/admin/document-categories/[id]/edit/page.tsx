import { notFound } from "next/navigation";

import { CategoryForm } from "@/components/admin/document-categories/category-form";

import {
    getDocumentCategories,
} from "@/lib/documents/document-service";

interface Props {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditDocumentCategoryPage({
                                                           params,
                                                       }: Props) {
    const { id } =
        await params;

    const categories =
        await getDocumentCategories();

    const category =
        categories.find(
            (c) =>
                c.id === id
        );

    if (!category) {
        notFound();
    }

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">
                Edit Category
            </h1>

            <CategoryForm
                mode="edit"
                category={
                    category
                }
            />
        </div>
    );
}