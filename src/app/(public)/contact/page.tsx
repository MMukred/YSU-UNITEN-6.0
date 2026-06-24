import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
    return (
        <main>
            {/* Hero */}
            <section className="relative overflow-hidden bg-gradient-to-b from-[#0F2747] via-[#12305A] to-[#07111F] py-28">
                <div className="container-width px-6 text-center">
          <span className="glass rounded-full px-5 py-2 text-sm text-white">
            تواصل معنا
          </span>

                    <h1 className="mt-8 text-5xl font-bold text-white md:text-7xl">
                        تواصل مع الاتحاد
                    </h1>

                    <p className="mx-auto mt-8 max-w-3xl text-lg text-white/80">
                        يسعدنا استقبال استفساراتكم واقتراحاتكم
                        والتواصل مع جميع الطلبة اليمنيين في UNITEN.
                    </p>
                </div>
            </section>

            {/* Contact Cards */}
            <section className="py-24">
                <div className="container-width px-6">
                    <div className="grid gap-8 md:grid-cols-3">
                        <div className="rounded-3xl border bg-card p-8 text-center">
                            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C9A227]/10">
                                <Mail className="h-6 w-6 text-[#C9A227]" />
                            </div>

                            <h3 className="text-xl font-bold">
                                البريد الإلكتروني
                            </h3>

                            <p className="mt-4 text-muted-foreground">
                                ysu@uniten.edu.my
                            </p>
                        </div>

                        <div className="rounded-3xl border bg-card p-8 text-center">
                            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C9A227]/10">
                                <Phone className="h-6 w-6 text-[#C9A227]" />
                            </div>

                            <h3 className="text-xl font-bold">
                                الهاتف
                            </h3>

                            <p className="mt-4 text-muted-foreground">
                                +60 XX-XXX XXXX
                            </p>
                        </div>

                        <div className="rounded-3xl border bg-card p-8 text-center">
                            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C9A227]/10">
                                <MapPin className="h-6 w-6 text-[#C9A227]" />
                            </div>

                            <h3 className="text-xl font-bold">
                                الموقع
                            </h3>

                            <p className="mt-4 text-muted-foreground">
                                Universiti Tenaga Nasional (UNITEN)
                            </p>
                        </div>
                    </div>

                    <div className="mt-16 rounded-3xl border bg-card p-10">
                        <h2 className="mb-8 text-center text-3xl font-bold">
                            نموذج التواصل
                        </h2>

                        <div className="grid gap-6 md:grid-cols-2">
                            <input
                                placeholder="الاسم"
                                className="rounded-2xl border bg-background p-4"
                            />

                            <input
                                placeholder="البريد الإلكتروني"
                                className="rounded-2xl border bg-background p-4"
                            />
                        </div>

                        <input
                            placeholder="الموضوع"
                            className="mt-6 w-full rounded-2xl border bg-background p-4"
                        />

                        <textarea
                            rows={6}
                            placeholder="الرسالة"
                            className="mt-6 w-full rounded-2xl border bg-background p-4"
                        />

                        <button
                            className="
                mt-6 rounded-2xl
                bg-[#C9A227]
                px-8 py-4
                font-bold
                text-[#0F2747]
              "
                        >
                            إرسال الرسالة
                        </button>
                    </div>
                </div>
            </section>
        </main>
    );
}