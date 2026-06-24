"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, Home } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function GlobalError({
                                        error,
                                        reset,
                                    }: {
    error: Error & {
        digest?: string;
    };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <html lang="ar" dir="rtl">
        <body>
        <main
            className="
                        flex
                        min-h-screen
                        items-center
                        justify-center
                        px-6
                    "
        >
            <div className="max-w-2xl text-center">
                <div
                    className="
                                mb-6
                                text-7xl
                                font-extrabold
                                text-red-500
                            "
                >
                    !
                </div>

                <h1 className="text-4xl font-bold">
                    حدث خطأ غير متوقع
                </h1>

                <p
                    className="
                                mt-6
                                text-lg
                                text-muted-foreground
                            "
                >
                    نعتذر، حدث خطأ أثناء معالجة
                    الطلب. يمكنك إعادة المحاولة
                    أو العودة إلى الصفحة الرئيسية.
                </p>

                <div
                    className="
                                mt-10
                                flex
                                flex-wrap
                                justify-center
                                gap-4
                            "
                >
                    <Button
                        onClick={() =>
                            reset()
                        }
                    >
                        <RefreshCw className="ml-2 h-4 w-4" />
                        إعادة المحاولة
                    </Button>

                    <Button
                        asChild
                        variant="outline"
                    >
                        <Link href="/">
                            <Home className="ml-2 h-4 w-4" />
                            الرئيسية
                        </Link>
                    </Button>
                </div>
            </div>
        </main>
        </body>
        </html>
    );
}