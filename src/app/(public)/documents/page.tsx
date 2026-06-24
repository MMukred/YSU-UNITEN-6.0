import type { Metadata } from "next";
import Link from "next/link";
import {
    FileText,
    Download,
    FolderOpen,
    CalendarDays,
} from "lucide-react";

import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
    title: "الوثائق",
    description:
        "الوصول إلى الوثائق والنماذج والملفات الرسمية الخاصة باتحاد الطلبة اليمنيين في جامعة UNITEN.",
};

const documents = [
    {
        id: 1,
        title: "اللائحة التنظيمية للاتحاد",
        category: "إداري",
        date: "2026",
    },
    {
        id: 2,
        title: "دليل الطالب اليمني",
        category: "أكاديمي",
        date: "2026",
    },
    {
        id: 3,
        title: "استمارة الانضمام",
        category: "نماذج",
        date: "2026",
    },
    {
        id: 4,
        title: "سياسة الخصوصية",
        category: "قانوني",
        date: "2026",
    },
    {
        id: 5,
        title: "التقرير السنوي",
        category: "تقارير",
        date: "2026",
    },
    {
        id: 6,
        title: "دليل اللجان",
        category: "إداري",
        date: "2026",
    },
];

export const revalidate = 3600;

export default function DocumentsPage() {
    return (
        <>
            <BreadcrumbJsonLd
                items={[
                    {
                        name: "الرئيسية",
                        url: "https://ysuuniten.com",
                    },
                    {
                        name: "الوثائق",
                        url: "https://ysuuniten.com/documents",
                    },
                ]}
            />

            <main>
                {/* Hero */}

                <section
                    className="
                        relative
                        overflow-hidden
                        bg-gradient-to-b
                        from-[#0F2747]
                        via-[#12305A]
                        to-[#07111F]
                        py-28
                    "
                >
                    <div className="container-width px-6 text-center">
                        <span className="glass rounded-full px-5 py-2 text-sm text-white">
                            مركز الوثائق
                        </span>

                        <h1 className="mt-8 text-5xl font-bold text-white md:text-7xl">
                            الوثائق والنماذج
                        </h1>

                        <p
                            className="
                                mx-auto
                                mt-8
                                max-w-3xl
                                text-lg
                                text-white/80
                            "
                        >
                            الوصول إلى الوثائق الرسمية
                            والنماذج والأدلة الخاصة
                            باتحاد الطلبة اليمنيين.
                        </p>
                    </div>
                </section>

                {/* Stats */}

                <section className="py-16">
                    <div className="container-width px-6">
                        <div className="grid gap-6 md:grid-cols-3">
                            <div
                                className="
                                    rounded-3xl
                                    border
                                    bg-card
                                    p-8
                                    text-center
                                "
                            >
                                <FileText className="mx-auto h-8 w-8 text-[#C9A227]" />

                                <div className="mt-4 text-4xl font-bold">
                                    25+
                                </div>

                                <p className="mt-2 text-muted-foreground">
                                    وثيقة
                                </p>
                            </div>

                            <div
                                className="
                                    rounded-3xl
                                    border
                                    bg-card
                                    p-8
                                    text-center
                                "
                            >
                                <FolderOpen className="mx-auto h-8 w-8 text-[#C9A227]" />

                                <div className="mt-4 text-4xl font-bold">
                                    6
                                </div>

                                <p className="mt-2 text-muted-foreground">
                                    تصنيفات
                                </p>
                            </div>

                            <div
                                className="
                                    rounded-3xl
                                    border
                                    bg-card
                                    p-8
                                    text-center
                                "
                            >
                                <Download className="mx-auto h-8 w-8 text-[#C9A227]" />

                                <div className="mt-4 text-4xl font-bold">
                                    100+
                                </div>

                                <p className="mt-2 text-muted-foreground">
                                    تحميل
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Documents */}

                <section className="pb-24">
                    <div className="container-width px-6">
                        <div className="mb-12">
                            <h2 className="text-4xl font-bold">
                                جميع الوثائق
                            </h2>

                            <p className="mt-4 text-muted-foreground">
                                سيتم لاحقاً ربط هذه الصفحة
                                بنظام إدارة وثائق متكامل
                                باستخدام Supabase Storage.
                            </p>
                        </div>

                        <div className="space-y-5">
                            {documents.map(
                                (
                                    document
                                ) => (
                                    <article
                                        key={
                                            document.id
                                        }
                                        className="
                                            flex
                                            flex-col
                                            gap-4
                                            rounded-3xl
                                            border
                                            bg-card
                                            p-6
                                            transition-all
                                            hover:shadow-xl
                                            md:flex-row
                                            md:items-center
                                            md:justify-between
                                        "
                                    >
                                        <div className="flex items-center gap-4">
                                            <div
                                                className="
                                                    rounded-2xl
                                                    bg-[#C9A227]/10
                                                    p-4
                                                "
                                            >
                                                <FileText
                                                    className="
                                                        h-5
                                                        w-5
                                                        text-[#C9A227]
                                                    "
                                                />
                                            </div>

                                            <div>
                                                <h3 className="font-bold">
                                                    {
                                                        document.title
                                                    }
                                                </h3>

                                                <div
                                                    className="
                                                        mt-2
                                                        flex
                                                        flex-wrap
                                                        items-center
                                                        gap-4
                                                        text-sm
                                                        text-muted-foreground
                                                    "
                                                >
                                                    <span>
                                                        {
                                                            document.category
                                                        }
                                                    </span>

                                                    <span className="flex items-center gap-1">
                                                        <CalendarDays className="h-3.5 w-3.5" />

                                                        {
                                                            document.date
                                                        }
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <Button
                                            asChild
                                            variant="outline"
                                        >
                                            <Link
                                                href="#"
                                            >
                                                <Download className="ml-2 h-4 w-4" />
                                                تحميل
                                            </Link>
                                        </Button>
                                    </article>
                                )
                            )}
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}