import { ArrowLeft } from "lucide-react";

const leaders = [
    {
        id: 1,
        name: "محمد أحمد",
        position: "رئيس الاتحاد",
    },
    {
        id: 2,
        name: "أحمد علي",
        position: "نائب الرئيس",
    },
    {
        id: 3,
        name: "عبدالله محمد",
        position: "الأمين العام",
    },
    {
        id: 4,
        name: "خالد حسن",
        position: "المسؤول الإعلامي",
    },
];

export function LeadershipPreview() {
    return (
        <section className="bg-muted/30 py-24">
            <div className="container-width px-6">
                <div className="mb-12 text-center">
                    <h2 className="text-4xl font-bold">
                        القيادة الحالية
                    </h2>

                    <p className="mt-4 text-muted-foreground">
                        أعضاء الهيئة الإدارية الحالية للاتحاد
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {leaders.map((leader) => (
                        <div
                            key={leader.id}
                            className="overflow-hidden rounded-3xl border bg-card transition-all hover:-translate-y-1 hover:shadow-xl"
                        >
                            <div className="h-56 bg-gradient-to-br from-[#0F2747] to-[#163965]" />

                            <div className="p-6 text-center">
                                <h3 className="text-lg font-bold">
                                    {leader.name}
                                </h3>

                                <p className="mt-2 text-sm text-[#C9A227]">
                                    {leader.position}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-10 text-center">
                    <button className="inline-flex items-center gap-2 font-medium text-[#C9A227]">
                        عرض جميع أعضاء الإدارة
                        <ArrowLeft className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </section>
    );
}