import type { Metadata } from "next";
import Link from "next/link";
import {
    Users,
    GraduationCap,
    CalendarDays,
    Trophy,
    ArrowLeft,
    Target,
    Eye,
    Heart,
    Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";

export const metadata: Metadata = {
    title: "من نحن",
    description:
        "تعرف على اتحاد الطلبة اليمنيين في جامعة UNITEN ورؤيتنا ورسالتنا وقيمنا وإنجازاتنا.",
};

const stats = [
    {
        title: "طالب يمني",
        value: "100+",
        icon: Users,
    },
    {
        title: "لجان",
        value: "9",
        icon: GraduationCap,
    },
    {
        title: "فعاليات",
        value: "20+",
        icon: CalendarDays,
    },
    {
        title: "سنوات العطاء",
        value: "2+",
        icon: Trophy,
    },
];

const values = [
    {
        title: "القيادة",
        description:
            "تمكين الطلبة وصناعة قادة المستقبل.",
        icon: Sparkles,
    },
    {
        title: "الخدمة",
        description:
            "خدمة الطلبة اليمنيين وتمثيلهم بأفضل صورة.",
        icon: Heart,
    },
    {
        title: "التميز",
        description:
            "السعي نحو أعلى معايير الجودة والاحترافية.",
        icon: Target,
    },
];

const timeline = [
    {
        year: "2024",
        title: "تأسيس الاتحاد",
    },
    {
        year: "2024",
        title: "إطلاق أول الفعاليات الطلابية",
    },
    {
        year: "2025",
        title: "توسّع اللجان والأنشطة",
    },
    {
        year: "2026",
        title: "إطلاق منصة YSU UNITEN",
    },
];

export default function AboutPage() {
    return (
        <>
            <BreadcrumbJsonLd
                items={[
                    {
                        name: "الرئيسية",
                        url: "https://ysuuniten.com",
                    },
                    {
                        name: "من نحن",
                        url: "https://ysuuniten.com/about",
                    },
                ]}
            />

            <main>
                {/* HERO */}

                <section
                    className="
                        relative
                        overflow-hidden
                        bg-gradient-to-b
                        from-[#0F2747]
                        via-[#12305A]
                        to-[#07111F]
                        py-36
                    "
                >
                    <div className="container-width px-6 text-center">
                        <span className="glass rounded-full px-5 py-2 text-sm text-white">
                            YSU UNITEN
                        </span>

                        <h1
                            className="
                                mt-8
                                text-5xl
                                font-bold
                                text-white
                                md:text-7xl
                            "
                        >
                            نمثل الطلبة اليمنيين
                            <br />
                            ونبني قادة المستقبل
                        </h1>

                        <p
                            className="
                                mx-auto
                                mt-8
                                max-w-3xl
                                text-lg
                                leading-8
                                text-white/80
                            "
                        >
                            اتحاد الطلبة اليمنيين في
                            جامعة UNITEN يعمل على دعم
                            الطلبة وتمكينهم أكاديمياً
                            واجتماعياً وقيادياً من خلال
                            المبادرات والبرامج والأنشطة
                            المختلفة.
                        </p>
                    </div>
                </section>

                {/* WHO WE ARE */}

                <section className="py-24">
                    <div className="container-width px-6">
                        <div className="grid gap-12 lg:grid-cols-2">
                            <div>
                                <h2 className="text-4xl font-bold">
                                    من نحن؟
                                </h2>

                                <p
                                    className="
                                        mt-6
                                        leading-9
                                        text-muted-foreground
                                    "
                                >
                                    تأسس اتحاد الطلبة
                                    اليمنيين في جامعة
                                    UNITEN عام 2024 ليكون
                                    الممثل الرسمي للطلبة
                                    اليمنيين داخل الجامعة
                                    ومنصة تجمعهم وتدعمهم
                                    وتساعدهم على تحقيق
                                    النجاح الأكاديمي
                                    والاجتماعي.
                                </p>

                                <p
                                    className="
                                        mt-6
                                        leading-9
                                        text-muted-foreground
                                    "
                                >
                                    يعمل الاتحاد على بناء
                                    مجتمع طلابي متماسك
                                    وتنظيم الفعاليات
                                    والمبادرات التي تسهم
                                    في تطوير الطلبة وإبراز
                                    حضورهم داخل الجامعة.
                                </p>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2">
                                {stats.map((stat) => {
                                    const Icon =
                                        stat.icon;

                                    return (
                                        <div
                                            key={
                                                stat.title
                                            }
                                            className="
                                                rounded-3xl
                                                border
                                                bg-card
                                                p-8
                                            "
                                        >
                                            <Icon
                                                className="
                                                    h-8
                                                    w-8
                                                    text-[#C9A227]
                                                "
                                            />

                                            <div className="mt-4 text-4xl font-bold">
                                                {
                                                    stat.value
                                                }
                                            </div>

                                            <p className="mt-2 text-muted-foreground">
                                                {
                                                    stat.title
                                                }
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* EXECUTIVE BOARD */}

                <section className="bg-muted/30 py-24">
                    <div className="container-width px-6">
                        <div className="mb-12 text-center">
                            <h2 className="text-4xl font-bold">
                                الهيئة التنفيذية
                            </h2>

                            <p className="mt-4 text-muted-foreground">
                                سيتم ربط هذه البطاقات
                                لاحقاً بقاعدة البيانات.
                            </p>
                        </div>

                        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
                            {[
                                "الرئيس",
                                "نائب الرئيس",
                                "الأمين العام",
                                "أمين الصندوق",
                            ].map((role) => (
                                <div
                                    key={role}
                                    className="
                                        rounded-3xl
                                        border
                                        bg-card
                                        p-8
                                        text-center
                                    "
                                >
                                    <div
                                        className="
                                            mx-auto
                                            h-24
                                            w-24
                                            rounded-full
                                            bg-gradient-to-br
                                            from-[#0F2747]
                                            to-[#163965]
                                        "
                                    />

                                    <h3 className="mt-6 font-bold">
                                        {role}
                                    </h3>

                                    <p
                                        className="
                                            mt-2
                                            text-sm
                                            text-muted-foreground
                                        "
                                    >
                                        سيتم إضافته لاحقاً
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* MISSION + VISION */}

                <section className="py-24">
                    <div className="container-width px-6">
                        <div className="grid gap-8 lg:grid-cols-2">
                            <div className="rounded-3xl border bg-card p-10">
                                <Eye className="mb-6 h-10 w-10 text-[#C9A227]" />

                                <h2 className="text-3xl font-bold">
                                    رؤيتنا
                                </h2>

                                <p
                                    className="
                                        mt-6
                                        leading-8
                                        text-muted-foreground
                                    "
                                >
                                    أن يكون اتحاد الطلبة
                                    اليمنيين نموذجاً
                                    رائداً في تمكين الطلبة
                                    وخدمتهم وتمثيلهم داخل
                                    الجامعة وخارجها.
                                </p>
                            </div>

                            <div className="rounded-3xl border bg-card p-10">
                                <Target className="mb-6 h-10 w-10 text-[#C9A227]" />

                                <h2 className="text-3xl font-bold">
                                    رسالتنا
                                </h2>

                                <p
                                    className="
                                        mt-6
                                        leading-8
                                        text-muted-foreground
                                    "
                                >
                                    بناء مجتمع طلابي متعاون
                                    وتنظيم المبادرات
                                    والبرامج التي تسهم في
                                    تطوير الطلبة أكاديمياً
                                    واجتماعياً وقيادياً.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* VALUES */}

                <section className="bg-muted/30 py-24">
                    <div className="container-width px-6">
                        <div className="mb-12 text-center">
                            <h2 className="text-4xl font-bold">
                                قيمنا
                            </h2>
                        </div>

                        <div className="grid gap-6 md:grid-cols-3">
                            {values.map((value) => {
                                const Icon =
                                    value.icon;

                                return (
                                    <div
                                        key={
                                            value.title
                                        }
                                        className="
                                            rounded-3xl
                                            border
                                            bg-card
                                            p-8
                                        "
                                    >
                                        <Icon
                                            className="
                                                mb-5
                                                h-8
                                                w-8
                                                text-[#C9A227]
                                            "
                                        />

                                        <h3 className="font-bold">
                                            {
                                                value.title
                                            }
                                        </h3>

                                        <p className="mt-4 text-muted-foreground">
                                            {
                                                value.description
                                            }
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* TIMELINE */}

                <section className="py-24">
                    <div className="container-width px-6">
                        <div className="mb-12 text-center">
                            <h2 className="text-4xl font-bold">
                                رحلتنا
                            </h2>
                        </div>

                        <div className="mx-auto max-w-4xl space-y-6">
                            {timeline.map(
                                (item) => (
                                    <div
                                        key={`${item.year}-${item.title}`}
                                        className="
                                            rounded-3xl
                                            border
                                            bg-card
                                            p-6
                                        "
                                    >
                                        <div className="text-[#C9A227] font-bold">
                                            {
                                                item.year
                                            }
                                        </div>

                                        <h3 className="mt-2 font-bold">
                                            {
                                                item.title
                                            }
                                        </h3>
                                    </div>
                                )
                            )}
                        </div>
                    </div>
                </section>

                {/* CTA */}

                <section className="pb-24">
                    <div className="container-width px-6">
                        <div
                            className="
                                rounded-[40px]
                                bg-gradient-to-r
                                from-[#0F2747]
                                to-[#163965]
                                p-12
                                text-center
                                text-white
                            "
                        >
                            <h2 className="text-4xl font-bold">
                                كن جزءاً من رحلتنا
                            </h2>

                            <p className="mx-auto mt-6 max-w-2xl text-white/80">
                                انضم إلى مجتمع الطلبة
                                اليمنيين وساهم في صناعة
                                أثر حقيقي داخل الجامعة.
                            </p>

                            <Button
                                asChild
                                size="lg"
                                className="
                                    mt-8
                                    bg-[#C9A227]
                                    text-[#0F2747]
                                "
                            >
                                <Link href="/join">
                                    انضم إلينا

                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}