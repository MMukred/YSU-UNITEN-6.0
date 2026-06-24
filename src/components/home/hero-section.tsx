"use client";

import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";

import { Button } from "@/components/ui/button";

export function HeroSection() {
    return (
        <section className="relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0F2747] via-[#12305A] to-[#07111F]" />

            {/* Gold Glow */}
            <div className="absolute left-[-150px] top-[100px] h-[500px] w-[500px] rounded-full bg-[#C9A227]/15 blur-3xl" />

            <div className="absolute right-[-150px] bottom-[50px] h-[500px] w-[500px] rounded-full bg-[#C9A227]/10 blur-3xl" />

            {/* Grid Overlay */}
            <div
                className="
                absolute inset-0 opacity-[0.03]
                [background-image:linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)]
                [background-size:60px_60px]
              "
            />

            <div className="container-width relative z-10 px-6">
                <div className="flex min-h-[90vh] flex-col items-center justify-center text-center">
                    {/* Badge */}
                    <div className="glass mb-8 rounded-full px-5 py-2">
                        <span className="text-sm font-medium text-white">
                            اتحاد الطلبة اليمنيين • جامعة UNITEN
                        </span>
                    </div>

                    {/* H1 */}
                    <h1 className="max-w-6xl text-5xl font-bold leading-tight text-white md:text-7xl lg:text-8xl">
                        اتحاد الطلبة اليمنيين
                        <span className="mt-2 block text-[#C9A227]">
                            في جامعة UNITEN
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mt-8 max-w-3xl text-lg leading-8 text-white/80 md:text-xl">
                        منصة رسمية تجمع الطلبة اليمنيين في جامعة
                        يونيتن لتعزيز التواصل، تنظيم الفعاليات،
                        دعم النجاح الأكاديمي، وتنمية المهارات
                        القيادية والمجتمعية.
                    </p>

                    {/* Trust Tags */}
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <span className="glass rounded-full px-4 py-2 text-sm text-white">
                            🇾🇪 المجتمع اليمني
                        </span>

                        <span className="glass rounded-full px-4 py-2 text-sm text-white">
                            🎓 UNITEN
                        </span>

                        <span className="glass rounded-full px-4 py-2 text-sm text-white">
                            🤝 فعاليات وأنشطة
                        </span>

                        <span className="glass rounded-full px-4 py-2 text-sm text-white">
                            🚀 تطوير قيادي
                        </span>
                    </div>

                    {/* CTA */}
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                        <Button
                            asChild
                            size="lg"
                            className="
                                bg-[#C9A227]
                                text-black
                                shadow-[0_0_40px_rgba(201,162,39,0.35)]
                                hover:bg-[#d8b44b]
                            "
                        >
                            <Link href="/contact">
                                انضم إلينا
                                <ArrowLeft className="mr-2 h-4 w-4" />
                            </Link>
                        </Button>

                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="
                                border-white/20
                                bg-white/5
                                text-white
                                backdrop-blur-md
                                hover:bg-white/10
                            "
                        >
                            <Link href="/events">
                                <CalendarDays className="ml-2 h-4 w-4" />
                                الفعاليات القادمة
                            </Link>
                        </Button>
                    </div>

                    {/* Stats */}
                    <div className="mt-16 grid w-full max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
                        <div className="glass rounded-2xl p-6">
                            <div className="text-3xl font-bold text-white">
                                500+
                            </div>

                            <div className="mt-2 text-sm text-white/70">
                                عضو
                            </div>
                        </div>

                        <div className="glass rounded-2xl p-6">
                            <div className="text-3xl font-bold text-white">
                                50+
                            </div>

                            <div className="mt-2 text-sm text-white/70">
                                فعالية
                            </div>
                        </div>

                        <div className="glass rounded-2xl p-6">
                            <div className="text-3xl font-bold text-white">
                                10+
                            </div>

                            <div className="mt-2 text-sm text-white/70">
                                سنوات
                            </div>
                        </div>

                        <div className="glass rounded-2xl p-6">
                            <div className="text-3xl font-bold text-white">
                                100%
                            </div>

                            <div className="mt-2 text-sm text-white/70">
                                يقوده الطلبة
                            </div>
                        </div>
                    </div>

                    {/* Bottom Hint */}
                    <p className="mt-12 text-sm text-white/40">
                        اكتشف الفعاليات والإعلانات والفرص المتاحة
                        للطلبة اليمنيين في UNITEN
                    </p>
                </div>
            </div>
        </section>
    );
}