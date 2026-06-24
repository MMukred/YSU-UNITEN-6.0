import {
    Users,
    CalendarDays,
    Trophy,
    GraduationCap,
} from "lucide-react";

const stats = [
    {
        value: "500+",
        label: "طالب وطالبة",
        icon: Users,
    },
    {
        value: "50+",
        label: "فعالية وأنشطة",
        icon: CalendarDays,
    },
    {
        value: "10+",
        label: "سنوات من العطاء",
        icon: Trophy,
    },
    {
        value: "100%",
        label: "يقوده الطلبة",
        icon: GraduationCap,
    },
];

export function StatsSection() {
    return (
        <section className="py-24">
            <div className="container-width px-6">
                <div className="mb-12 text-center">
                    <h2 className="text-4xl font-bold">
                        أرقام نفخر بها
                    </h2>

                    <p className="mt-4 text-muted-foreground">
                        رحلة من الإنجازات
                        والأنشطة المجتمعية
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <div
                                key={stat.label}
                                className="
                  group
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
                    mx-auto
                    mb-5
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-[#C9A227]/10
                    transition-all
                    group-hover:bg-[#C9A227]/20
                  "
                                >
                                    <Icon
                                        className="
                        h-8
                        w-8
                        text-[#C9A227]
                      "
                                    />
                                </div>

                                <div
                                    className="
                    text-5xl
                    font-extrabold
                    text-[#0F2747]
                    dark:text-[#C9A227]
                  "
                                >
                                    {stat.value}
                                </div>

                                <div
                                    className="
                    mt-3
                    text-sm
                    font-medium
                    text-muted-foreground
                  "
                                >
                                    {stat.label}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}