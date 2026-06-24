import { notFound } from "next/navigation";

import { PartnerForm } from "@/components/admin/partners/partner-form";

import { getPartnerById } from "@/lib/partners/partner-service";

interface Props {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditPartnerPage({
                                                  params,
                                              }: Props) {
    const { id } =
        await params;

    let partner;

    try {
        partner =
            await getPartnerById(
                id
            );
    } catch {
        notFound();
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">
                    Edit Partner
                </h1>

                <p className="text-muted-foreground">
                    Update partner information.
                </p>
            </div>

            <PartnerForm
                mode="edit"
                partner={partner}
            />
        </div>
    );
}