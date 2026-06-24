"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
    Search,
    Calendar,
    Bell,
    Users,
    FileText,
    X,
} from "lucide-react";

import { useSearch } from "@/hooks/use-search";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface CommandPaletteProps {
    open: boolean;
    onClose: () => void;
}

export function CommandPalette({
                                   open,
                                   onClose,
                               }: CommandPaletteProps) {
    const router = useRouter();

    const [query, setQuery] = useState("");

    const results = useSearch(query);

    const prefersReducedMotion =
        useReducedMotion();

    useEffect(() => {
        const handler = (
            event: KeyboardEvent
        ) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener(
            "keydown",
            handler
        );

        return () => {
            window.removeEventListener(
                "keydown",
                handler
            );
        };
    }, [onClose]);

    useEffect(() => {
        if (!open) {
            setQuery("");
        }
    }, [open]);

    useEffect(() => {
        document.body.style.overflow =
            open ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    const getIcon = (
        type: string
    ) => {
        switch (type) {
            case "event":
                return Calendar;

            case "announcement":
                return Bell;

            case "leader":
                return Users;

            default:
                return FileText;
        }
    };

    const getTypeLabel = (
        type: string
    ) => {
        switch (type) {
            case "event":
                return "فعالية";

            case "announcement":
                return "إعلان";

            case "leader":
                return "قيادة";

            default:
                return "صفحة";
        }
    };

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    onClick={onClose}
                    initial={{
                        opacity: 0,
                    }}
                    animate={{
                        opacity: 1,
                    }}
                    exit={{
                        opacity: 0,
                    }}
                    transition={{
                        duration: 0.15,
                    }}
                    className="
            fixed inset-0 z-[999]
            flex items-start justify-center
            bg-[#020817]/85
            backdrop-blur-[20px]
            px-4 md:px-6
            pt-10 md:pt-14
          "
                >
                    <motion.div
                        onClick={(e) =>
                            e.stopPropagation()
                        }
                        initial={
                            prefersReducedMotion
                                ? false
                                : {
                                    opacity: 0,
                                    y: 20,
                                    scale: 0.98,
                                }
                        }
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                        }}
                        exit={{
                            opacity: 0,
                            y: 10,
                            scale: 0.98,
                        }}
                        transition={{
                            duration: 0.2,
                        }}
                        className="
              relative
              w-full
              max-w-[820px]
              overflow-hidden
              rounded-[32px]
              border border-white/10
              bg-[#0F2747]/95
              shadow-[0_25px_100px_rgba(0,0,0,0.55)]
            "
                    >
                        <div
                            className="
                pointer-events-none
                absolute inset-0
                bg-[radial-gradient(circle_at_top,rgba(201,162,39,0.08),transparent_45%)]
              "
                        />

                        <div
                            className="
                relative
                flex items-center gap-4
                border-b border-white/10
                px-6 py-5
              "
                        >
                            <Search
                                className="
                  h-5 w-5
                  text-[#C9A227]
                "
                            />

                            <input
                                autoFocus
                                value={query}
                                onChange={(e) =>
                                    setQuery(
                                        e.target
                                            .value
                                    )
                                }
                                placeholder="ابحث عن فعالية، إعلان أو عضو..."
                                className="
                  flex-1
                  bg-transparent
                  text-lg md:text-xl
                  text-white
                  outline-none
                  placeholder:text-white/40
                "
                            />

                            <button
                                onClick={onClose}
                                className="
                  flex h-10 w-10
                  items-center justify-center
                  rounded-full
                  border border-white/10
                  bg-white/5
                  text-white/60
                  transition-all
                  hover:bg-white/10
                  hover:text-white
                "
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {!query && (
                            <div
                                className="
                  border-b border-white/10
                  px-6 py-4
                "
                            >
                                <h3
                                    className="
                    mb-3
                    text-xs
                    font-semibold
                    tracking-wider
                    text-white/50
                  "
                                >
                                    عمليات البحث الشائعة
                                </h3>

                                <div className="flex flex-wrap gap-2">
                                    {[
                                        "الفعاليات",
                                        "الإعلانات",
                                        "القيادات",
                                        "من نحن",
                                    ].map(
                                        (
                                            item
                                        ) => (
                                            <button
                                                key={
                                                    item
                                                }
                                                onClick={() =>
                                                    setQuery(
                                                        item
                                                    )
                                                }
                                                className="
                          rounded-full
                          border border-white/10
                          bg-white/5
                          px-4 py-2
                          text-sm
                          text-white/80
                          transition-all
                          hover:bg-white/10
                        "
                                            >
                                                {
                                                    item
                                                }
                                            </button>
                                        )
                                    )}
                                </div>
                            </div>
                        )}

                        <div className="p-4">
                            {results.length ===
                            0 ? (
                                <div className="py-16 text-center">
                                    <p
                                        className="
                      text-lg
                      font-semibold
                      text-white/70
                    "
                                    >
                                        لم يتم
                                        العثور
                                        على
                                        نتائج
                                    </p>

                                    <p
                                        className="
                      mt-2
                      text-sm
                      text-white/40
                    "
                                    >
                                        ابحث
                                        عن
                                        فعالية،
                                        إعلان،
                                        قائد
                                        أو
                                        صفحة
                                    </p>
                                </div>
                            ) : (
                                <div
                                    className="
                    max-h-[360px]
                    overflow-y-auto
                    space-y-2
                    pr-2
                  "
                                >
                                    {results.map(
                                        (
                                            item
                                        ) => {
                                            const Icon =
                                                getIcon(
                                                    item.type
                                                );

                                            return (
                                                <button
                                                    key={
                                                        item.id
                                                    }
                                                    onClick={() => {
                                                        router.push(
                                                            item.href
                                                        );

                                                        onClose();
                                                    }}
                                                    className="
                            flex w-full items-center gap-4
                            rounded-2xl
                            border border-transparent
                            px-4 py-4
                            text-right
                            transition-all
                            hover:border-white/10
                            hover:bg-white/5
                          "
                                                >
                                                    <div
                                                        className="
                              flex h-11 w-11
                              items-center justify-center
                              rounded-xl
                              bg-white/5
                            "
                                                    >
                                                        <Icon
                                                            className="
                                h-5 w-5
                                text-[#C9A227]
                              "
                                                        />
                                                    </div>

                                                    <div className="flex-1">
                                                        <div
                                                            className="
                                font-semibold
                                text-white
                              "
                                                        >
                                                            {
                                                                item.title
                                                            }
                                                        </div>

                                                        <span
                                                            className="
                                mt-1 inline-flex
                                rounded-full
                                bg-white/5
                                px-2 py-1
                                text-[10px]
                                text-[#C9A227]
                              "
                                                        >
                                                            {getTypeLabel(
                                                                item.type
                                                            )}
                                                        </span>

                                                        <div
                                                            className="
                                mt-2
                                text-sm
                                text-white/60
                              "
                                                        >
                                                            {
                                                                item.description
                                                            }
                                                        </div>
                                                    </div>
                                                </button>
                                            );
                                        }
                                    )}
                                </div>
                            )}
                        </div>

                        <div
                            className="
                border-t border-white/10
                px-6 py-3
                text-xs
                text-white/40
              "
                        >
                            ESC للإغلاق •
                            Enter للانتقال
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}