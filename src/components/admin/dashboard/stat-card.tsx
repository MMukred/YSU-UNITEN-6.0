import {
    ArrowDownRight,
    ArrowUpRight,
} from "lucide-react";

interface StatCardProps {
    title: string;
    value?: number | null;
    change?: number | null;
    description?: string;
    icon?: React.ReactNode;
}

export function StatCard({
                             title,
                             value,
                             change,
                             description,
                             icon,
                         }: StatCardProps) {
    const hasValue =
        value !== null &&
        value !== undefined &&
        value > 0;

    const hasChange =
        change !== null &&
        change !== undefined &&
        change !== 0;

    const positive =
        typeof change === "number" &&
        change > 0;

    const displayValue =
        hasValue
            ? new Intl.NumberFormat().format(
                value as number
            )
            : "--";

    return (
        <div
            className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-border/50
                bg-card
                p-6
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-primary/30
                hover:shadow-2xl
            "
        >
            <div
                className="
                    absolute
                    left-0
                    top-0
                    h-full
                    w-1
                    bg-primary
                "
            />

            <div
                className="
                    flex
                    items-start
                    justify-between
                "
            >
                <div
                    className="
                        flex
                        h-11
                        w-11
                        items-center
                        justify-center
                        rounded-2xl
                        bg-primary/10
                        text-primary
                        ring-1
                        ring-primary/10
                    "
                >
                    {icon}
                </div>

                {hasChange ? (
                    <div
                        className={`
                            flex
                            items-center
                            gap-1.5
                            rounded-full
                            px-3
                            py-1.5
                            text-xs
                            font-semibold
                            ${
                            positive
                                ? "bg-emerald-500/10 text-emerald-500"
                                : "bg-red-500/10 text-red-500"
                        }
                        `}
                    >
                        {positive ? (
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        ) : (
                            <ArrowDownRight className="h-3.5 w-3.5" />
                        )}

                        {positive
                            ? `+${change}`
                            : change}
                    </div>
                ) : (
                    <div
                        className="
                            rounded-full
                            border
                            bg-muted/50
                            px-3
                            py-1.5
                            text-xs
                            text-muted-foreground
                        "
                    >
                        --
                    </div>
                )}
            </div>

            <div className="mt-8">
                <h2
                    className="
                        text-[3.25rem]
                        font-black
                        leading-none
                        tracking-tight
                    "
                >
                    {displayValue}
                </h2>

                <p
                    className="
                        mt-3
                        text-base
                        font-semibold
                    "
                >
                    {title}
                </p>

                <div
                    className="
                        mt-4
                        flex
                        items-center
                        justify-between
                    "
                >
                    <p
                        className="
                            text-xs
                            text-muted-foreground
                        "
                    >
                        {description ??
                            "No data available"}
                    </p>

                    {hasChange && (
                        <span
                            className={`
                                text-xs
                                font-medium
                                ${
                                positive
                                    ? "text-emerald-500"
                                    : "text-red-500"
                            }
                            `}
                        >
                            {positive
                                ? "Trending Up"
                                : "Trending Down"}
                        </span>
                    )}
                </div>
            </div>

            <div
                className="
                    absolute
                    inset-x-0
                    bottom-0
                    h-px
                    bg-gradient-to-r
                    from-transparent
                    via-primary/20
                    to-transparent
                    opacity-0
                    transition-opacity
                    duration-300
                    group-hover:opacity-100
                "
            />
        </div>
    );
}