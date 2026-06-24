import { CategoryForm } from "@/components/admin/event-categories/category-form";

export default function NewCategoryPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">
                    Create Category
                </h1>

                <p className="text-muted-foreground">
                    Create a new event category.
                </p>
            </div>

            <CategoryForm mode="create" />
        </div>
    );
}