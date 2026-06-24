import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowLeft,
    Users,
    GraduationCap,
    Handshake,
    Heart,
    Megaphone,
    Trophy,
    CheckCircle2,
} from "lucide-react";

import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
    title: "انضم إلينا",
    description:
        "انضم إلى اتحاد الطلبة اليمنيين في جامعة UNITEN وشارك في الأنشطة واللجان والمبادرات الطلابية.",
};

const benefits = [
    {
        title: "التطوير القيادي",
        description:
            "اكتسب مهارات القيادة والإدارة والعمل المؤسسي.",
        icon: Trophy,
    },
    {
        title: "بناء العلاقات",
        description:
            "كوّن شبكة قوية من العلاقات مع الطلبة والخريجين.",
        icon: Handshake,
    },
    {
        title: "تنظيم الفعاليات",
        description:
            "ساهم في تنظيم الأنشطة والبرامج الطلابية.",
        icon: Megaphone,
    },
    {
        title: "خدمة المجتمع",
        description:
            "شارك في المبادرات المجتمعية والإنسانية.",
        icon: Heart,
    },
];

const committees = [
    {
        name: "اللجنة الإعلامية",
        description:
            "إدارة المحتوى والتصميم والتغطيات الإعلامية.",
        members: 12,
    },
    {
        name: "اللجنة الأكاديمية",
        description:
            "دعم الطلبة أكاديمياً وتنظيم البرامج التعليمية.",
        members: 8,
    },
    {
        name: "اللجنة الاجتماعية",
        description:
            "تنظيم الأنشطة الاجتماعية وتعزيز الترابط.",
        members: 15,
    },
    {
        name: "اللجنة الرياضية",
        description:
            "تنظيم البطولات والأنشطة الرياضية.",
        members: 10,
    },
    {
        name: "اللجنة التقنية",
        description:
            "تطوير الأنظمة والموقع والحلول التقنية.",
        members: 6,
    },
];

const requirements = [
    "أن يكون المتقدم طالباً في جامعة UNITEN",
    "الالتزام بأهداف ورسالة الاتحاد",
    "القدرة على العمل ضمن فريق",
    "الاستعداد للمشاركة في الأنشطة والفعاليات",
];

export default function JoinPage() {
    return (
        <>
            <BreadcrumbJsonLd
                items={[
                    {
                        name: "الرئيسية",
                        url: "https://ysuuniten.com",
                    },
                    {
                        name: "انضم إلينا",
                        url: "https://ysuuniten.com/join",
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
                            فرص الانضمام
                        </span>

                        <h1 className="mt-8 text-5xl font-bold text-white md:text-7xl">
                            انضم إلى اتحاد الطلبة اليمنيين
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
                            كن جزءاً من مجتمع الطلبة اليمنيين
                            في جامعة UNITEN وساهم في صناعة
                            أثر حقيقي داخل الحرم الجامعي
                            وخارجه.
                        </p>

                        <Button
                            size="lg"
                            className="
                                mt-10
                                bg-gradient-to-r
                                from-[#C9A227]
                                to-[#E0BC4D]
                                text-[#0F2747]
                                font-bold
                            "
                        >
                            تقديم طلب الانضمام

                            <ArrowLeft className="mr-2 h-4 w-4" />
                        </Button>
                    </div>
                </section>

                {/* Benefits */}

                <section className="py-24">
                    <div className="container-width px-6">
                        <div className="mb-12 text-center">
                            <h2 className="text-4xl font-bold">
                                لماذا تنضم إلينا؟
                            </h2>

                            <p className="mt-4 text-muted-foreground">
                                فرص للنمو والتطوير والمشاركة
                                في صناعة التغيير.
                            </p>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                            {benefits.map(
                                (benefit) => {
                                    const Icon =
                                        benefit.icon;

                                    return (
                                        <div
                                            key={
                                                benefit.title
                                            }
                                            className="
                                                rounded-3xl
                                                border
                                                bg-card
                                                p-8
                                                transition-all
                                                hover:-translate-y-1
                                                hover:shadow-xl
                                            "
                                        >
                                            <div
                                                className="
                                                    mb-5
                                                    inline-flex
                                                    rounded-2xl
                                                    bg-[#C9A227]/10
                                                    p-4
                                                "
                                            >
                                                <Icon
                                                    className="
                                                        h-6
                                                        w-6
                                                        text-[#C9A227]
                                                    "
                                                />
                                            </div>

                                            <h3 className="font-bold">
                                                {
                                                    benefit.title
                                                }
                                            </h3>

                                            <p
                                                className="
                                                    mt-3
                                                    text-sm
                                                    text-muted-foreground
                                                "
                                            >
                                                {
                                                    benefit.description
                                                }
                                            </p>
                                        </div>
                                    );
                                }
                            )}
                        </div>
                    </div>
                </section>

                {/* Committees */}

                <section className="bg-muted/30 py-24">
                    <div className="container-width px-6">
                        <div className="mb-12 text-center">
                            <h2 className="text-4xl font-bold">
                                اللجان المتاحة
                            </h2>

                            <p className="mt-4 text-muted-foreground">
                                اختر اللجنة التي تناسب
                                اهتماماتك ومهاراتك.
                            </p>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                            {committees.map(
                                (
                                    committee
                                ) => (
                                    <div
                                        key={
                                            committee.name
                                        }
                                        className="
                                            rounded-3xl
                                            border
                                            bg-card
                                            p-8
                                        "
                                    >
                                        <h3 className="text-xl font-bold">
                                            {
                                                committee.name
                                            }
                                        </h3>

                                        <p
                                            className="
                                                mt-4
                                                text-sm
                                                text-muted-foreground
                                            "
                                        >
                                            {
                                                committee.description
                                            }
                                        </p>

                                        <div
                                            className="
                                                mt-6
                                                flex
                                                items-center
                                                gap-2
                                                text-sm
                                                text-[#C9A227]
                                            "
                                        >
                                            <Users className="h-4 w-4" />
                                            {
                                                committee.members
                                            }{" "}
                                            عضو
                                        </div>

                                        <Button
                                            className="mt-6 w-full"
                                            variant="outline"
                                        >
                                            التقديم
                                        </Button>
                                    </div>
                                )
                            )}
                        </div>
                    </div>
                </section>

                {/* Requirements */}

                <section className="py-24">
                    <div className="container-width px-6">
                        <div className="mx-auto max-w-4xl">
                            <div className="mb-12 text-center">
                                <h2 className="text-4xl font-bold">
                                    شروط الانضمام
                                </h2>
                            </div>

                            <div
                                className="
                                    rounded-3xl
                                    border
                                    bg-card
                                    p-10
                                "
                            >
                                <div className="space-y-5">
                                    {requirements.map(
                                        (
                                            item
                                        ) => (
                                            <div
                                                key={
                                                    item
                                                }
                                                className="
                                                    flex
                                                    items-center
                                                    gap-3
                                                "
                                            >
                                                <CheckCircle2
                                                    className="
                                                        h-5
                                                        w-5
                                                        text-[#C9A227]
                                                    "
                                                />

                                                <span>
                                                    {
                                                        item
                                                    }
                                                </span>
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>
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
                            <GraduationCap
                                className="
                                    mx-auto
                                    h-12
                                    w-12
                                    text-[#C9A227]
                                "
                            />

                            <h2 className="mt-6 text-4xl font-bold">
                                هل أنت مستعد للانضمام؟
                            </h2>

                            <p className="mx-auto mt-6 max-w-2xl text-white/80">
                                سيتم قريباً ربط هذه الصفحة
                                بنظام التقديم الإلكتروني
                                وإدارة الطلبات.
                            </p>

                            <Button
                                size="lg"
                                className="
                                    mt-8
                                    bg-[#C9A227]
                                    text-[#0F2747]
                                    hover:bg-[#D9B13A]
                                "
                            >
                                تقديم طلب الانضمام
                            </Button>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}