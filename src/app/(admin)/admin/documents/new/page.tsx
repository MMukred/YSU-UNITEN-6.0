import { DocumentForm } from "@/components/admin/documents/document-form";

import {
    getDocumentCategories,
} from "@/lib/documents/document-service";

export default async function NewDocumentPage() {
    const categories =
        await getDocumentCategories();

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">
                    Create Document
                </h1>

                <p className="text-muted-foreground">
                    Upload a new document.
                </p>
            </div>

            <DocumentForm
                mode="create"
                categories={categories}
            />
        </div>
    );
}