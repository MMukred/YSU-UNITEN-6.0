import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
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
                        text-8xl
                        font-extrabold
                        text-[#C9A227]
                    "
                >
                    404
                </div>

                <h1 className="text-4xl font-bold">
                    الصفحة غير موجودة
                </h1>

                <p
                    className="
                        mt-6
                        text-lg
                        text-muted-foreground
                    "
                >
                    عذراً، الصفحة التي تبحث عنها غير
                    موجودة أو تم نقلها إلى مكان آخر.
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
                    <Button asChild>
                        <Link href="/">
                            <Home className="ml-2 h-4 w-4" />
                            العودة للرئيسية
                        </Link>
                    </Button>

                    <Button
                        asChild
                        variant="outline"
                    >
                        <Link href="/events">
                            استعراض الفعاليات
                            <ArrowLeft className="mr-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </main>
    );
}