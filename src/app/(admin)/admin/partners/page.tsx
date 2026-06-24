import Link from "next/link";

import { Button } from "@/components/ui/button";

import { DeletePartnerButton } from "@/components/admin/partners/delete-partner-button";

import {
    getPartners,
} from "@/lib/partners/partner-service";

export default async function PartnersPage() {
    const partners =
        await getPartners();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">
                        Partners
                    </h1>

                    <p className="text-muted-foreground">
                        Manage sponsors and strategic partners.
                    </p>
                </div>

                <Button asChild>
                    <Link href="/admin/partners/new">
                        Create Partner
                    </Link>
                </Button>
            </div>

            {partners.length === 0 ? (
                <div className="rounded-3xl border border-dashed p-12 text-center">
                    <h3 className="text-lg font-semibold">
                        No Partners Found
                    </h3>

                    <p className="mt-2 text-muted-foreground">
                        Create your first partner.
                    </p>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {partners.map(
                        (partner) => (
                            <div
                                key={
                                    partner.id
                                }
                                className="overflow-hidden rounded-3xl border bg-card"
                            >
                                <div className="flex h-52 items-center justify-center border-b bg-muted/30 p-8">
                                    {partner.logo_url ? (
                                        <img
                                            src={
                                                partner.logo_url
                                            }
                                            alt={
                                                partner.name
                                            }
                                            className="max-h-full max-w-full object-contain"
                                        />
                                    ) : (
                                        <div className="text-sm text-muted-foreground">
                                            No Logo
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-4 p-5">
                                    <div>
                                        <h3 className="font-semibold">
                                            {
                                                partner.name
                                            }
                                        </h3>

                                        <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                                            {partner.description ||
                                                "No description"}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {partner.sponsor_level && (
                                            <span className="rounded-full border px-2 py-1 text-xs">
                                                {
                                                    partner.sponsor_level
                                                }
                                            </span>
                                        )}

                                        {partner.featured && (
                                            <span className="rounded-full bg-amber-500/10 px-2 py-1 text-xs text-amber-600">
                                                Featured
                                            </span>
                                        )}

                                        <span
                                            className={`rounded-full px-2 py-1 text-xs ${
                                                partner.active
                                                    ? "bg-green-500/10 text-green-600"
                                                    : "bg-red-500/10 text-red-600"
                                            }`}
                                        >
                                            {partner.active
                                                ? "Active"
                                                : "Inactive"}
                                        </span>
                                    </div>

                                    {partner.website_url && (
                                        <a
                                            href={
                                                partner.website_url
                                            }
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="block truncate text-sm text-primary hover:underline"
                                        >
                                            {
                                                partner.website_url
                                            }
                                        </a>
                                    )}

                                    <div className="flex gap-2">
                                        <Button
                                            asChild
                                            size="sm"
                                            variant="outline"
                                            className="flex-1"
                                        >
                                            <Link
                                                href={`/admin/partners/${partner.id}/edit`}
                                            >
                                                Edit
                                            </Link>
                                        </Button>

                                        <DeletePartnerButton
                                            id={
                                                partner.id
                                            }
                                            name={
                                                partner.name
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