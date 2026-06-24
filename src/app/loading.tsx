export default function Loading() {
    return (
        <main className="min-h-screen">
            <section className="relative overflow-hidden bg-gradient-to-b from-[#0F2747] via-[#12305A] to-[#07111F] py-28">
                <div className="container-width px-6 text-center">
                    <div className="mx-auto h-10 w-40 animate-pulse rounded-full bg-white/10" />

                    <div className="mx-auto mt-8 h-16 w-96 max-w-full animate-pulse rounded-2xl bg-white/10" />

                    <div className="mx-auto mt-6 h-6 w-[600px] max-w-full animate-pulse rounded-xl bg-white/10" />
                </div>
            </section>

            <section className="py-20">
                <div className="container-width px-6">
                    <div className="mb-10 h-10 w-64 animate-pulse rounded-xl bg-muted" />

                    <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                        {Array.from({
                            length: 6,
                        }).map((_, index) => (
                            <div
                                key={index}
                                className="overflow-hidden rounded-3xl border bg-card"
                            >
                                <div className="h-48 animate-pulse bg-muted" />

                                <div className="p-6">
                                    <div className="h-6 w-3/4 animate-pulse rounded bg-muted" />

                                    <div className="mt-4 h-4 animate-pulse rounded bg-muted" />

                                    <div className="mt-2 h-4 w-5/6 animate-pulse rounded bg-muted" />

                                    <div className="mt-6 h-4 w-1/2 animate-pulse rounded bg-muted" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}