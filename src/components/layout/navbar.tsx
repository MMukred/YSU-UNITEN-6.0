"use client";

import Image from "next/image";
import Link from "next/link";
import { MobileMenu } from "./mobile-menu";
import { usePathname } from "next/navigation";
import { Menu, Users } from "lucide-react";
import { useEffect, useState } from "react";

import { SearchButton } from "@/components/search/search-button";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";

const navigation = [
    { title: "الرئيسية", href: "/" },
    { title: "من نحن", href: "/about" },
    { title: "الفعاليات", href: "/events" },
    { title: "الإعلانات", href: "/announcements" },
    { title: "القيادات", href: "/leaders" },
    { title: "تواصل معنا", href: "/contact" },
];

export function Navbar() {
    const pathname = usePathname();

    const [scrolled, setScrolled] =
        useState(false);

    const [
        mobileMenuOpen,
        setMobileMenuOpen,
    ] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <header className="sticky top-4 z-50 px-4">
            <div
                className="
          relative
          mx-auto
          max-w-[1360px]
          overflow-hidden
          rounded-[34px]
          border border-white/10
          bg-gradient-to-b
          from-[#183B69]/95
          via-[#14345B]/95
          to-[#0F2747]/95
          backdrop-blur-3xl
          shadow-[0_30px_90px_rgba(0,0,0,0.45)]
        "
            >
                <div
                    className="
            pointer-events-none
            absolute inset-0
            bg-[radial-gradient(circle_at_right,rgba(201,162,39,0.08),transparent_35%)]
          "
                />

                <div
                    className="
            absolute bottom-0
            left-20 right-20
            h-px
            bg-gradient-to-r
            from-transparent
            via-[#C9A227]/50
            to-transparent
          "
                />

                <div
                    className={`
            flex items-center justify-between
            px-6 md:px-10
            transition-all duration-300
            ${scrolled ? "h-[88px]" : "h-[104px]"}
          `}
                >
                    {/* LOGO */}
                    <Link
                        href="/"
                        className="
              relative
              flex items-center justify-center
              transition-all duration-300
              hover:scale-[1.03]
            "
                    >
                        <div
                            className="
                absolute inset-0
                rounded-full
                bg-[#C9A227]/10
                blur-3xl
              "
                        />

                        <Image
                            src="/logo/ysu-logo.svg"
                            alt="YSU UNITEN"
                            width={scrolled ? 80 : 98}
                            height={scrolled ? 80 : 98}
                            priority
                            className="
                relative
                object-contain
                transition-all duration-300
                hover:rotate-1
                drop-shadow-[0_0_24px_rgba(201,162,39,0.20)]
              "
                        />
                    </Link>

                    {/* CENTER */}
                    <div className="hidden lg:flex items-center gap-4">
                        <nav
                            className="
                flex items-center gap-1
                rounded-full
                border border-white/10
                bg-white/[0.04]
                p-1.5
                backdrop-blur-xl
                shadow-[0_12px_40px_rgba(0,0,0,0.25)]
              "
                        >
                            {navigation.map((item) => {
                                const active = pathname === item.href;

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`
                      rounded-full
                      px-6 py-2.5
                      text-sm
                      font-semibold
                      transition-all duration-300
                      hover:-translate-y-0.5
                      ${
                                            active
                                                ? `
                            bg-gradient-to-r
                            from-[#C9A227]
                            to-[#E0BC4D]
                            text-[#0F2747]
                            shadow-[0_0_24px_rgba(201,162,39,0.18)]
                          `
                                                : `
                            text-white/80
                            hover:text-white
                            hover:bg-white/5
                          `
                                        }
                    `}
                                    >
                                        {item.title}
                                    </Link>
                                );
                            })}
                        </nav>

                        <SearchButton />
                    </div>

                    {/* ACTIONS */}
                    <div className="flex items-center gap-2">
                        <div
                            className="
                flex items-center gap-2
                rounded-full
                border border-white/10
                bg-white/[0.04]
                p-1
              "
                        >
                            <ThemeToggle />

                            <Button
                                className="
                  bg-gradient-to-r
                  from-[#C9A227]
                  to-[#E0BC4D]
                  text-[#0F2747]
                  font-bold
                  transition-all duration-300
                  hover:scale-[1.03]
                  active:scale-95
                  shadow-[0_0_30px_rgba(201,162,39,0.30)]
                "
                            >
                                <Users className="ml-2 h-4 w-4" />
                                انضم إلينا
                            </Button>
                        </div>

                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() =>
                                setMobileMenuOpen(true)
                            }
                            className="
    lg:hidden
    text-white
    hover:bg-white/10
    hover:text-white
  "
                        >
                            <Menu className="h-5 w-5" />
                        </Button>
                    </div>
                </div>
            </div>
            <MobileMenu
                open={mobileMenuOpen}
                onClose={() =>
                    setMobileMenuOpen(false)
                }
            />
        </header>
    );
}