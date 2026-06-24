"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    Megaphone,
    GraduationCap,
    Users,
    Trophy,
    Laptop,
    HeartHandshake,
    Briefcase,
    Camera,
    Shield,
    ArrowLeft,
    type LucideIcon,
} from "lucide-react";

import Link from "next/link";

import { Button } from "@/components/ui/button";

interface Committee {
    id: number;
    name: string;
    description: string;
    members: number;
    icon: LucideIcon;
    responsibilities: string[];
}

const committees: Committee[] = [
    {
        id: 1,
        name: "اللجنة الإعلامية",
        description:
            "مسؤولة عن إدارة المحتوى والتصميم والتغطيات الإعلامية ومنصات التواصل الاجتماعي وإبراز أنشطة الاتحاد بصورة احترافية.",
        members: 12,
        icon: Megaphone,
        responsibilities: [
            "إدارة المنصات الرقمية",
            "تصميم المواد الإعلامية",
            "التغطيات والتوثيق",
            "إنتاج المحتوى",
        ],
    },
    {
        id: 2,
        name: "اللجنة الأكاديمية",
        description:
            "دعم الطلبة أكاديمياً وتنظيم البرامج التعليمية وورش العمل والمبادرات التطويرية.",
        members: 10,
        icon: GraduationCap,
        responsibilities: [
            "الورش التعليمية",
            "الدعم الأكاديمي",
            "الإرشاد الطلابي",
            "البرامج التطويرية",
        ],
    },
    {
        id: 3,
        name: "اللجنة الاجتماعية",
        description:
            "تعزيز العلاقات بين الطلبة اليمنيين وبناء مجتمع طلابي متماسك ومتعاون.",
        members: 15,
        icon: Users,
        responsibilities: [
            "الأنشطة الاجتماعية",
            "استقبال الطلبة الجدد",
            "المبادرات المجتمعية",
            "التواصل الطلابي",
        ],
    },
    {
        id: 4,
        name: "اللجنة الرياضية",
        description:
            "تنظيم البطولات والفعاليات الرياضية وتشجيع النشاط البدني والروح التنافسية.",
        members: 8,
        icon: Trophy,
        responsibilities: [
            "البطولات الرياضية",
            "الأنشطة الترفيهية",
            "إدارة الفرق",
            "المنافسات الطلابية",
        ],
    },
    {
        id: 5,
        name: "اللجنة التقنية",
        description:
            "تطوير الأنظمة والمنصات الرقمية والموقع الإلكتروني للاتحاد.",
        members: 6,
        icon: Laptop,
        responsibilities: [
            "تطوير الموقع",
            "إدارة الأنظمة",
            "الدعم التقني",
            "الأتمتة والتحسين",
        ],
    },
    {
        id: 6,
        name: "اللجنة التطوعية",
        description:
            "تنظيم الأعمال التطوعية والمبادرات الإنسانية وخدمة المجتمع.",
        members: 14,
        icon: HeartHandshake,
        responsibilities: [
            "الأعمال التطوعية",
            "المبادرات الإنسانية",
            "خدمة المجتمع",
            "تنسيق الفرق",
        ],
    },
    {
        id: 7,
        name: "اللجنة المالية",
        description:
            "إدارة الموارد المالية وإعداد التقارير والميزانيات الخاصة بالاتحاد.",
        members: 5,
        icon: Briefcase,
        responsibilities: [
            "إعداد الميزانيات",
            "إدارة المصروفات",
            "التقارير المالية",
            "المتابعة المحاسبية",
        ],
    },
    {
        id: 8,
        name: "لجنة التوثيق",
        description:
            "توثيق الفعاليات والأنشطة وبناء أرشيف مؤسسي احترافي.",
        members: 7,
        icon: Camera,
        responsibilities: [
            "التصوير",
            "الأرشفة",
            "إدارة الملفات",
            "التوثيق المؤسسي",
        ],
    },
    {
        id: 9,
        name: "اللجنة التنظيمية",
        description:
            "إدارة الفعاليات والمشاريع والبرامج وضمان تنفيذها بكفاءة عالية.",
        members: 9,
        icon: Shield,
        responsibilities: [
            "إدارة الفعاليات",
            "التنسيق اللوجستي",
            "إدارة المشاريع",
            "التخطيط التنفيذي",
        ],
    },
];

export function CommitteeShowcase() {
    const [activeCommittee, setActiveCommittee] =
        useState<Committee>(committees[0]);

    const ActiveIcon = activeCommittee.icon;

    return (
        <section className="py-24">
            <div className="container-width px-6">
                <div className="mb-12 text-center">
                    <h2 className="text-4xl font-bold">
                        لجان الاتحاد
                    </h2>

                    <p className="mt-4 text-muted-foreground">
                        اختر اللجنة التي تناسب مهاراتك
                        واهتماماتك وابدأ رحلتك معنا.
                    </p>
                </div>

                <div
                    className="
                        overflow-hidden
                        rounded-[40px]
                        border
                        bg-card
                        shadow-xl
                    "
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeCommittee.id}
                            initial={{
                                opacity: 0,
                                y: 24,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            exit={{
                                opacity: 0,
                                y: -24,
                            }}
                            transition={{
                                duration: 0.25,
                            }}
                            className="p-8 md:p-12"
                        >
                            <div
                                className="
                                    grid
                                    gap-10
                                    lg:grid-cols-[1.5fr_0.9fr]
                                "
                            >
                                <div>
                                    <div
                                        className="
                                            mb-6
                                            inline-flex
                                            rounded-3xl
                                            bg-[#C9A227]/10
                                            p-5
                                        "
                                    >
                                        <ActiveIcon
                                            className="
                                                h-10
                                                w-10
                                                text-[#C9A227]
                                            "
                                        />
                                    </div>

                                    <h3 className="text-4xl font-bold">
                                        {activeCommittee.name}
                                    </h3>

                                    <p
                                        className="
                                            mt-6
                                            max-w-3xl
                                            text-lg
                                            leading-9
                                            text-muted-foreground
                                        "
                                    >
                                        {
                                            activeCommittee.description
                                        }
                                    </p>

                                    <div
                                        className="
                                            mt-8
                                            flex
                                            flex-wrap
                                            gap-4
                                        "
                                    >
                                        <div
                                            className="
                                                rounded-full
                                                border
                                                px-5
                                                py-2
                                                text-sm
                                                font-medium
                                            "
                                        >
                                            👥{" "}
                                            {
                                                activeCommittee.members
                                            }{" "}
                                            عضو
                                        </div>

                                        <div
                                            className="
                                                rounded-full
                                                border
                                                px-5
                                                py-2
                                                text-sm
                                                font-medium
                                            "
                                        >
                                            ⭐ لجنة فعالة
                                        </div>

                                        <div
                                            className="
                                                rounded-full
                                                border
                                                px-5
                                                py-2
                                                text-sm
                                                font-medium
                                            "
                                        >
                                            🎯 فرص قيادية
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <div
                                        className="
                                            rounded-3xl
                                            border
                                            bg-background
                                            p-6
                                        "
                                    >
                                        <h4
                                            className="
                                                mb-5
                                                text-lg
                                                font-bold
                                            "
                                        >
                                            المسؤوليات
                                        </h4>

                                        <div className="space-y-4">
                                            {activeCommittee.responsibilities.map(
                                                (
                                                    responsibility
                                                ) => (
                                                    <div
                                                        key={
                                                            responsibility
                                                        }
                                                        className="
                                                            flex
                                                            items-center
                                                            gap-3
                                                        "
                                                    >
                                                        <div
                                                            className="
                                                                h-2
                                                                w-2
                                                                rounded-full
                                                                bg-[#C9A227]
                                                            "
                                                        />

                                                        <span>
                                                            {
                                                                responsibility
                                                            }
                                                        </span>
                                                    </div>
                                                )
                                            )}
                                        </div>

                                        <Button
                                            asChild
                                            className="
                                                mt-8
                                                w-full
                                                bg-gradient-to-r
                                                from-[#C9A227]
                                                to-[#E0BC4D]
                                                text-[#0F2747]
                                                font-bold
                                            "
                                        >
                                            <Link href="/join">
                                                انضم للجنة

                                                <ArrowLeft className="mr-2 h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    <div
                        className="
                            border-t
                            bg-muted/30
                            p-6
                        "
                    >
                        <div
                            className="
                                flex
                                gap-3
                                overflow-x-auto
                                pb-2
                            "
                        >
                            {committees.map(
                                (committee) => {
                                    const Icon =
                                        committee.icon;

                                    const active =
                                        activeCommittee.id ===
                                        committee.id;

                                    return (
                                        <button
                                            key={
                                                committee.id
                                            }
                                            type="button"
                                            onClick={() =>
                                                setActiveCommittee(
                                                    committee
                                                )
                                            }
                                            className={`
                                                flex
                                                min-w-[220px]
                                                items-center
                                                gap-3
                                                rounded-2xl
                                                border
                                                px-5
                                                py-4
                                                text-right
                                                transition-all
                                                duration-300
                                                ${
                                                active
                                                    ? `
                                                            scale-105
                                                            border-[#C9A227]
                                                            bg-[#C9A227]
                                                            text-[#0F2747]
                                                            shadow-lg
                                                        `
                                                    : `
                                                            bg-background
                                                            hover:border-[#C9A227]/40
                                                            hover:shadow-md
                                                        `
                                            }
                                            `}
                                        >
                                            <Icon
                                                className="
                                                    h-5
                                                    w-5
                                                    shrink-0
                                                "
                                            />

                                            <div>
                                                <div
                                                    className="
                                                        text-sm
                                                        font-bold
                                                    "
                                                >
                                                    {
                                                        committee.name
                                                    }
                                                </div>

                                                <div
                                                    className="
                                                        mt-1
                                                        text-xs
                                                        opacity-70
                                                    "
                                                >
                                                    {
                                                        committee.members
                                                    }{" "}
                                                    عضو
                                                </div>
                                            </div>
                                        </button>
                                    );
                                }
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}