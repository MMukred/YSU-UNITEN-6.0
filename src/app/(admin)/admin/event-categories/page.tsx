import Link from "next/link";

import {
    getEventCategories,
} from "@/lib/events/event-service";

import { Button } from "@/components/ui/button";

import { DeleteCategoryButton } from "@/components/admin/event-categories/delete-category-button";

export default async function EventCategoriesPage() {
    const categories =
        await getEventCategories();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">
                        Event Categories
                    </h1>

                    <p className="text-muted-foreground">
                        Manage event categories.
                    </p>
                </div>

                <Button asChild>
                    <Link href="/admin/event-categories/new">
                        Create Category
                    </Link>
                </Button>
            </div>

            <div className="grid gap-4">
                {categories.length === 0 ? (
                    <div className="rounded-2xl border border-dashed p-10 text-center">
                        <h3 className="text-lg font-semibold">
                            No Categories Found
                        </h3>

                        <p className="mt-2 text-muted-foreground">
                            Create your first event category.
                        </p>
                    </div>
                ) : (
                    categories.map(
                        (category) => (
                            <div
                                key={
                                    category.id
                                }
                                className="rounded-2xl border p-5"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex items-start gap-4">
                                        <div
                                            className="mt-1 h-5 w-5 rounded-full border"
                                            style={{
                                                background:
                                                    category.color ||
                                                    "#0f2747",
                                            }}
                                        />

                                        <div>
                                            <h3 className="font-semibold">
                                                {
                                                    category.name
                                                }
                                            </h3>

                                            <p className="mt-1 text-sm text-muted-foreground">
                                                {category.description ||
                                                    "No description"}
                                            </p>

                                            {category.icon && (
                                                <p className="mt-2 text-xs text-muted-foreground">
                                                    Icon:{" "}
                                                    {
                                                        category.icon
                                                    }
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <Button
                                            asChild
                                            size="sm"
                                            variant="outline"
                                        >
                                            <Link
                                                href={`/admin/event-categories/${category.id}/edit`}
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
                    )
                )}
            </div>
        </div>
    );
}