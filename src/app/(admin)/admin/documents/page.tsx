import Link from "next/link";

import { Button } from "@/components/ui/button";

import { DeleteDocumentButton } from "@/components/admin/documents/delete-document-button";

import {
    getDocuments,
} from "@/lib/documents/document-service";

export default async function DocumentsPage() {
    const documents =
        await getDocuments();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">
                        Documents
                    </h1>

                    <p className="text-muted-foreground">
                        Manage files, forms, guides and resources.
                    </p>
                </div>

                <Button asChild>
                    <Link href="/admin/documents/new">
                        Upload Document
                    </Link>
                </Button>
            </div>

            {documents.length === 0 ? (
                <div className="rounded-3xl border border-dashed p-12 text-center">
                    <h3 className="text-lg font-semibold">
                        No Documents Found
                    </h3>

                    <p className="mt-2 text-muted-foreground">
                        Upload your first document.
                    </p>
                </div>
            ) : (
                <div className="grid gap-4">
                    {documents.map(
                        (document) => (
                            <div
                                key={
                                    document.id
                                }
                                className="rounded-3xl border p-5"
                            >
                                <div className="flex items-start justify-between gap-6">
                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="font-semibold">
                                                {
                                                    document.title
                                                }
                                            </h3>

                                            <span
                                                className={`rounded-full px-2 py-1 text-xs ${
                                                    document.published
                                                        ? "bg-green-500/10 text-green-600"
                                                        : "bg-muted"
                                                }`}
                                            >
                                                {document.published
                                                    ? "Published"
                                                    : "Draft"}
                                            </span>

                                            <span className="rounded-full border px-2 py-1 text-xs">
                                                {
                                                    document.visibility
                                                }
                                            </span>
                                        </div>

                                        <p className="mt-2 text-sm text-muted-foreground">
                                            {document.description ||
                                                "No description"}
                                        </p>

                                        <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
                                            {document.category?.name && (
                                                <span>
                                                    Category:{" "}
                                                    {
                                                        document.category.name
                                                    }
                                                </span>
                                            )}

                                            {document.file_size ? (
                                                <span>
                                                    Size:{" "}
                                                    {(
                                                        document.file_size /
                                                        1024 /
                                                        1024
                                                    ).toFixed(
                                                        2
                                                    )}{" "}
                                                    MB
                                                </span>
                                            ) : null}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        {document.file_url && (
                                            <Button
                                                asChild
                                                size="sm"
                                                variant="secondary"
                                            >
                                                <a
                                                    href={
                                                        document.file_url
                                                    }
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    View
                                                </a>
                                            </Button>
                                        )}

                                        <Button
                                            asChild
                                            size="sm"
                                            variant="outline"
                                        >
                                            <Link
                                                href={`/admin/documents/${document.id}/edit`}
                                            >
                                                Edit
                                            </Link>
                                        </Button>

                                        <DeleteDocumentButton
                                            id={
                                                document.id
                                            }
                                            title={
                                                document.title
                                            }
                                        />
                                    </div>
                                </div>
                            </div>
                        )
                    )}
                </div>
            )}
        </div>
    );
}