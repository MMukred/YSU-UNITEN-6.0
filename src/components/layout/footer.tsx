export function Footer() {
    return (
        <footer className="border-t border-border mt-20">
            <div className="container mx-auto px-4 py-10">
                <div className="flex flex-col items-center gap-3 text-center">
                    <h3 className="text-lg font-bold text-[#C9A227]">
                        YSU UNITEN
                    </h3>

                    <p className="text-sm text-muted-foreground">
                        Yemeni Students Union - Universiti Tenaga Nasional
                    </p>

                    <p className="text-xs text-muted-foreground">
                        © {new Date().getFullYear()} YSU UNITEN. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}