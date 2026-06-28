import Link from "next/link";

import { Button } from "@/components/ui/button";

import { DeleteCategoryButton } from "@/components/admin/document-categories/delete-category-button";

import {
    getDocumentCategories,
} from "@/lib/documents/document-service";

export default async function DocumentCategoriesPage() {
    const categories =
        await getDocumentCategories();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">
                    Document Categories
                </h1>

                <Button asChild>
                    <Link href="/admin/document-categories/new">
                        Create Category
                    </Link>
                </Button>
            </div>

            <div className="grid gap-4">
                {categories.map(
                    (
                        category
                    ) => (
                        <div
                            key={
                                category.id
                            }
                            className="rounded-2xl border p-4"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="font-semibold">
                                        {
                                            category.name
                                        }
                                    </h3>

                                    <p className="text-sm text-muted-foreground">
                                        {
                                            category.description
                                        }
                                    </p>
                                </div>

                                <div className="flex gap-2">
                                    <Button
                                        asChild
                                        size="sm"
                                        variant="outline"
                                    >
                                        <Link
                                            href={`/admin/document-categories/${category.id}/edit`}
                                        >
                                            Edit
                                        </Link>
                                    </Button>

                                    <DeleteCategoryButton
                                        id={
                                            category.id
                                        }
                                        name={
                                            category.name
                                        }
                                    />
                                </div>
                            </div>
                        </div>
                    )
                )}
            </div>
        </div>
    );
}