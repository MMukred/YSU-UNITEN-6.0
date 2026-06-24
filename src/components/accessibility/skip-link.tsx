"use client";

export function SkipLink() {
    return (
        <a
            href="#main-content"
            className="
        sr-only
        focus:not-sr-only
        focus:fixed
        focus:top-4
        focus:right-4
        focus:z-[9999]
        focus:rounded-xl
        focus:bg-[#C9A227]
        focus:px-4
        focus:py-3
        focus:font-semibold
        focus:text-[#0F2747]
        focus:shadow-lg
      "
        >
            الانتقال إلى المحتوى
        </a>
    );
}