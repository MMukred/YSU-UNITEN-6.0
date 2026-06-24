"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
    const { resolvedTheme, setTheme } =
        useTheme();

    const [mounted, setMounted] =
        useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <Button
                variant="ghost"
                size="icon"
                className="
          h-11
          w-11
          rounded-full
          border
          border-white/10
          bg-white/[0.04]
        "
            />
        );
    }

    const isDark =
        resolvedTheme === "dark";

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={() =>
                setTheme(
                    isDark
                        ? "light"
                        : "dark"
                )
            }
            aria-label="Toggle Theme"
            className="
        h-11
        w-11
        rounded-full
        border
        border-white/10
        bg-white/[0.04]
        text-white/80
        transition-all
        duration-300
        hover:border-[#C9A227]/30
        hover:bg-white/10
        hover:text-white
        hover:shadow-[0_0_20px_rgba(201,162,39,0.15)]
      "
        >
            {isDark ? (
                <Sun className="h-5 w-5" />
            ) : (
                <Moon className="h-5 w-5" />
            )}
        </Button>
    );
}