import type { Metadata } from "next";

import { Users } from "lucide-react";

import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { committeeMembers } from "@/data/committee";

export const metadata: Metadata = {
    title: "القيادات",
    description:
        "تعرف على أعضاء الهيئة الإدارية لاتحاد الطلبة اليمنيين في جامعة UNITEN.",
};

export default function LeadersPage() {
    return (
        <>
            <BreadcrumbJsonLd
                items={[
                    {
                        name: "الرئيسية",
                        url: "https://ysuuniten.com",
                    },
                    {
                        name: "القيادات",
                        url: "https://ysuuniten.com/leaders",
                    },
                ]}
            />

            <section className="py-24">
                <div className="container-width px-6">
                    <div className="mb-16 text-center">
                        <div
                            className="
                                mb-4
                                inline-flex
                                items-center
                                gap-2
                                rounded-full
                                bg-[#C9A227]/10
                                px-4
                                py-2
                                text-sm
                                font-medium
                                text-[#C9A227]
                            "
                        >
                            <Users className="h-4 w-4" />
                            الهيئة الإدارية
                        </div>

                        <h1 className="text-5xl font-bold">
                            القيادة الحالية
                        </h1>

                        <p
                            className="
                                mx-auto
                                mt-6
                                max-w-3xl
                                text-lg
                                text-muted-foreground
                            "
                        >
                            تعرف على أعضاء الهيئة الإدارية الحالية
                            لاتحاد الطلبة اليمنيين في جامعة UNITEN.
                        </p>
                    </div>

                    {committeeMembers.length === 0 ? (
                        <div
                            className="
                                rounded-3xl
                                border
                                bg-card
                                p-16
                                text-center
                            "
                        >
                            <Users
                                className="
                                    mx-auto
                                    mb-4
                                    h-12
                                    w-12
                                    text-muted-foreground
                                "
                            />

                            <h2 className="text-2xl font-semibold">
                                سيتم الإعلان قريباً
                            </h2>

                            <p className="mt-3 text-muted-foreground">
                                سيتم نشر أعضاء الهيئة الإدارية
                                الحالية قريباً.
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                            {committeeMembers.map(
                                (member) => (
                                    <div
                                        key={member.id}
                                        className="
                                            overflow-hidden
                                            rounded-3xl
                                            border
                                            bg-card
                                            transition-all
                                            hover:-translate-y-2
                                            hover:shadow-2xl
                                        "
                                    >
                                        <div
                                            className="
                                                flex
                                                h-64
                                                items-center
                                                justify-center
                                                bg-gradient-to-br
                                                from-[#0F2747]
                                                to-[#163965]
                                            "
                                        >
                                            <Users className="h-16 w-16 text-white/70" />
                                        </div>

                                        <div className="p-6 text-center">
                                            <h3 className="text-xl font-bold">
                                                {member.name}
                                            </h3>

                                            <p
                                                className="
                                                    mt-2
                                                    text-sm
                                                    text-[#C9A227]
                                                "
                                            >
                                                {member.bio ??
                                                    "عضو الهيئة الإدارية"}
                                            </p>
                                        </div>
                                    </div>
                                )
                            )}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}