export const siteConfig = {
    name: "YSU UNITEN",
    shortName: "YSU",
    description: "Yemeni Students Union - Universiti Tenaga Nasional",
    url: "https://ysu.my",

    locale: "ar",
    direction: "rtl",

    links: {
        facebook: "",
        instagram: "",
        telegram: "",
        whatsapp: "",
        email: "",
    },
} as const;

export type SiteConfig = typeof siteConfig;