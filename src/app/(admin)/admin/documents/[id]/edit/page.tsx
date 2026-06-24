import { notFound } from "next/navigation";

import { DocumentForm } from "@/components/admin/documents/document-form";

import {
    getDocumentById,
    getDocumentCategories,
} from "@/lib/documents/document-service";

interface Props {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditDocumentPage({
                                                   params,
                                               }: Props) {
    const { id } =
        await params;

    let document;

    try {
        document =
            await getDocumentById(
                id
            );
    } catch {
        notFound();
    }

    const categories =
        await getDocumentCategories();

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">
                    Edit Document
                </h1>

                <p className="text-muted-foreground">
                    Update document information.
                </p>
            </div>

            <DocumentForm
                mode="edit"
                document={document}
                categories={categories}
            />
        </div>
    );
}