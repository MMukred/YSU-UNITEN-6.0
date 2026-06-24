"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    AnimatePresence,
    motion,
} from "framer-motion";
import {
    Search,
    Users,
    X,
} from "lucide-react";
import {
    useEffect,
    useRef,
} from "react";

import { Button } from "@/components/ui/button";
import { useSearchDialog } from "@/components/search/search-provider";

const navigation = [
    {
        title: "الرئيسية",
        href: "/",
    },
    {
        title: "من نحن",
        href: "/about",
    },
    {
        title: "الفعاليات",
        href: "/events",
    },
    {
        title: "الإعلانات",
        href: "/announcements",
    },
    {
        title: "القيادات",
        href: "/leaders",
    },
    {
        title: "تواصل معنا",
        href: "/contact",
    },
];

interface MobileMenuProps {
    open: boolean;
    onClose: () => void;
}

export function MobileMenu({
                               open,
                               onClose,
                           }: MobileMenuProps) {
    const pathname =
        usePathname();

    const { openSearch } =
        useSearchDialog();

    const panelRef =
        useRef<HTMLDivElement>(
            null
        );

    useEffect(() => {
        document.body.style.overflow =
            open
                ? "hidden"
                : "";

        return () => {
            document.body.style.overflow =
                "";
        };
    }, [open]);

    useEffect(() => {
        if (!open) {
            return;
        }

        const handleEscape = (
            event: KeyboardEvent
        ) => {
            if (
                event.key ===
                "Escape"
            ) {
                onClose();
            }
        };

        document.addEventListener(
            "keydown",
            handleEscape
        );

        return () => {
            document.removeEventListener(
                "keydown",
                handleEscape
            );
        };
    }, [
        open,
        onClose,
    ]);

    useEffect(() => {
        if (
            open &&
            panelRef.current
        ) {
            panelRef.current.focus();
        }
    }, [open]);

    return (
        <AnimatePresence>
            {open && (
                <>
                    <motion.div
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
                            duration: 0.2,
                        }}
                        onClick={
                            onClose
                        }
                        aria-hidden="true"
                        className="
                            fixed
                            inset-0
                            z-[998]
                            bg-black/70
                            backdrop-blur-xl
                        "
                    />

                    <motion.div
                        id="mobile-menu"
                        ref={panelRef}
                        role="dialog"
                        aria-modal="true"
                        aria-label="القائمة الرئيسية"
                        tabIndex={-1}
                        initial={{
                            x: "100%",
                        }}
                        animate={{
                            x: 0,
                        }}
                        exit={{
                            x: "100%",
                        }}
                        transition={{
                            duration: 0.25,
                        }}
                        className="
                            fixed
                            inset-y-0
                            right-0
                            z-[999]
                            w-[90%]
                            max-w-[380px]
                            border-l
                            border-white/10
                            bg-[#0F2747]
                            shadow-[0_0_80px_rgba(0,0,0,0.45)]
                            outline-none
                        "
                    >
                        <div className="flex h-full flex-col">
                            {/* Header */}

                            <div
                                className="
                                    flex
                                    items-center
                                    justify-between
                                    border-b
                                    border-white/10
                                    px-6
                                    py-5
                                "
                            >
                                <h2
                                    className="
                                        text-lg
                                        font-bold
                                        text-white
                                    "
                                >
                                    YSU UNITEN
                                </h2>

                                <button
                                    type="button"
                                    aria-label="إغلاق القائمة"
                                    onClick={
                                        onClose
                                    }
                                    className="
                                        flex
                                        h-10
                                        w-10
                                        items-center
                                        justify-center
                                        rounded-full
                                        border
                                        border-white/10
                                        text-white
                                        transition-colors
                                        hover:bg-white/10
                                    "
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            </div>

                            {/* Navigation */}

                            <div
                                className="
                                    flex-1
                                    px-4
                                    py-6
                                "
                            >
                                <nav
                                    aria-label="التنقل الرئيسي"
                                    className="space-y-2"
                                >
                                    {navigation.map(
                                        (
                                            item
                                        ) => {
                                            const active =
                                                pathname ===
                                                item.href ||
                                                (
                                                    item.href !==
                                                    "/" &&
                                                    pathname.startsWith(
                                                        item.href
                                                    )
                                                );

                                            return (
                                                <Link
                                                    key={
                                                        item.href
                                                    }
                                                    href={
                                                        item.href
                                                    }
                                                    aria-current={
                                                        active
                                                            ? "page"
                                                            : undefined
                                                    }
                                                    onClick={
                                                        onClose
                                                    }
                                                    className={`
                                                        flex
                                                        items-center
                                                        rounded-2xl
                                                        px-5
                                                        py-4
                                                        text-lg
                                                        font-medium
                                                        transition-all
                                                        ${
                                                        active
                                                            ? `
                                                                    bg-gradient-to-r
                                                                    from-[#C9A227]
                                                                    to-[#E0BC4D]
                                                                    text-[#0F2747]
                                                                `
                                                            : `
                                                                    text-white/80
                                                                    hover:bg-white/5
                                                                    hover:text-white
                                                                `
                                                    }
                                                    `}
                                                >
                                                    {
                                                        item.title
                                                    }
                                                </Link>
                                            );
                                        }
                                    )}
                                </nav>
                            </div>

                            {/* Footer */}

                            <div
                                className="
                                    space-y-3
                                    border-t
                                    border-white/10
                                    p-4
                                "
                            >
                                <Button
                                    variant="outline"
                                    onClick={() => {
                                        onClose();

                                        openSearch();
                                    }}
                                    className="
                                        w-full
                                        justify-start
                                        border-white/10
                                        bg-white/5
                                        text-white
                                        hover:bg-white/10
                                    "
                                >
                                    <Search className="ml-2 h-4 w-4" />
                                    البحث
                                </Button>

                                <Button
                                    asChild
                                    className="
                                        w-full
                                        bg-gradient-to-r
                                        from-[#C9A227]
                                        to-[#E0BC4D]
                                        text-[#0F2747]
                                        font-bold
                                    "
                                >
                                    <Link
                                        href="/join"
                                        onClick={
                                            onClose
                                        }
                                    >
                                        <Users className="ml-2 h-4 w-4" />
                                        انضم إلينا
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}