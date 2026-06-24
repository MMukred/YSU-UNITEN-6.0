import { Handshake, ArrowLeft } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

const partners = [
    {
        id: 1,
        name: "Universiti Tenaga Nasional",
    },
    {
        id: 2,
        name: "Yemeni Students Union Malaysia",
    },
    {
        id: 3,
        name: "Athar Academy",
    },
    {
        id: 4,
        name: "Community Partner",
    },
];

export function PartnersPreview() {
    return (
        <section className="py-24">
            <div className="container-width px-6">
                <div className="mb-12 text-center">
                    <h2 className="text-4xl font-bold">
                        الشركاء والداعمون
                    </h2>

                    <p className="mt-4 text-muted-foreground">
                        المؤسسات والجهات التي نتعاون معها
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {partners.map((partner) => (
                        <div
                            key={partner.id}
                            className="
                group
                flex flex-col items-center justify-center
                rounded-3xl
                border
                bg-card
                p-8
                text-center
                transition-all
                hover:-translate-y-2
                hover:shadow-2xl
              "
                        >
                            <div
                                className="
                  mb-4
                  rounded-2xl
                  bg-[#C9A227]/10
                  p-4
                  transition-all
                  group-hover:bg-[#C9A227]/20
                "
                            >
                                <Handshake
                                    className="
                    h-8 w-8
                    text-[#C9A227]
                  "
                                />
                            </div>

                            <h3
                                className="
                  font-semibold
                  transition-colors
                  group-hover:text-[#C9A227]
                "
                            >
                                {partner.name}
                            </h3>
                        </div>
                    ))}
                </div>

                <div className="mt-10 text-center">
                    <Button
                        asChild
                        variant="outline"
                    >
                        <Link href="/about">
                            تعرف علينا أكثر
                            <ArrowLeft className="mr-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}