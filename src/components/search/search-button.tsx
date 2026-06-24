"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useSearchDialog } from "./search-provider";

export function SearchButton() {
    const { openSearch } =
        useSearchDialog();

    return (
        <motion.div
            whileHover={{
                scale: 1.05,
            }}
            whileTap={{
                scale: 0.96,
            }}
        >
            <Button
                size="icon"
                variant="ghost"
                onClick={openSearch}
                aria-label="Search"
                className="
          relative
          h-11
          w-11
          rounded-full
          border
          border-white/10
          bg-white/[0.04]
          text-white/70
          transition-all
          duration-300
          hover:border-[#C9A227]/30
          hover:bg-white/10
          hover:text-white
          hover:shadow-[0_0_20px_rgba(201,162,39,0.15)]
        "
            >
                <Search className="h-4 w-4" />

                <span
                    className="
            absolute
            -top-1
            -right-1
            h-2
            w-2
            rounded-full
            bg-[#C9A227]
          "
                />
            </Button>
        </motion.div>
    );
}