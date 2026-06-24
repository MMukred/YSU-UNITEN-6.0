import type {
    Metadata,
    Viewport,
} from "next";

import {
    Geist,
    Geist_Mono,
} from "next/font/google";

import "./globals.css";

import { SkipLink } from "@/components/accessibility/skip-link";
import { OrganizationJsonLd } from "@/components/seo/organization-json-ld";
import { AppProvider } from "@/providers/app-provider";
import { Toaster } from "sonner";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL(
        "https://ysuuniten.com"
    ),

    title: {
        default: "YSU UNITEN",
        template:
            "%s | YSU UNITEN",
    },

    description:
        "اتحاد الطلبة اليمنيين في جامعة يونيتن - منصة رسمية للفعاليات والإعلانات والأنشطة الطلابية.",

    applicationName:
        "YSU UNITEN",

    keywords: [
        "YSU",
        "UNITEN",
        "Yemeni Students Union",
        "Yemen",
        "Malaysia",
        "Universiti Tenaga Nasional",
        "Yemeni Students",
        "Yemeni Community",
        "طلاب اليمن",
        "اتحاد الطلبة اليمنيين",
        "يونيتن",
    ],

    authors: [
        {
            name: "YSU UNITEN",
        },
    ],

    creator:
        "YSU UNITEN",

    publisher:
        "YSU UNITEN",

    category:
        "Education",

    alternates: {
        canonical:
            "https://ysuuniten.com",
    },

    robots: {
        index: true,
        follow: true,

        googleBot: {
            index: true,
            follow: true,
            "max-video-preview":
                -1,
            "max-image-preview":
                "large",
            "max-snippet":
                -1,
        },
    },

    openGraph: {
        type: "website",

        locale: "ar_MY",

        url:
            "https://ysuuniten.com",

        siteName:
            "YSU UNITEN",

        title:
            "YSU UNITEN",

        description:
            "Yemeni Students Union at Universiti Tenaga Nasional",

        images: [
            {
                url: "/og-image.png",
                width: 1200,
                height: 630,
                alt: "YSU UNITEN",
            },
        ],
    },

    twitter: {
        card:
            "summary_large_image",

        title:
            "YSU UNITEN",

        description:
            "Yemeni Students Union at Universiti Tenaga Nasional",

        images: [
            "/og-image.png",
        ],
    },

    icons: {
        icon:
            "/logo/icon.svg",

        shortcut:
            "/logo/icon.svg",

        apple:
            "/logo/icon.svg",
    },

    manifest:
        "/site.webmanifest",
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor:
        "#0F2747",
    colorScheme:
        "light dark",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="ar"
            dir="rtl"
            suppressHydrationWarning
        >
        <body
            className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
        >
        <Toaster richColors />
        <OrganizationJsonLd />

        <SkipLink />

        <AppProvider>
            {children}
        </AppProvider>
        </body>
        </html>
    );
}