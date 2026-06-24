import { PartnerForm } from "@/components/admin/partners/partner-form";

export default function NewPartnerPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">
                    Create Partner
                </h1>

                <p className="text-muted-foreground">
                    Add a new sponsor or partner.
                </p>
            </div>

            <PartnerForm
                mode="create"
            />
        </div>
    );
}