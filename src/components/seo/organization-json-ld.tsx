export function OrganizationJsonLd() {
    const jsonLd = {
        "@context":
            "https://schema.org",

        "@type":
            "Organization",

        name:
            "YSU UNITEN",

        alternateName:
            "Yemeni Students Union UNITEN",

        url:
            "https://ysuuniten.com",

        logo:
            "https://ysuuniten.com/logo/ysu-logo.svg",

        description:
            "Yemeni Students Union at Universiti Tenaga Nasional",

        foundingLocation: {
            "@type": "Place",
            name: "Universiti Tenaga Nasional",
        },

        address: {
            "@type":
                "PostalAddress",

            addressCountry:
                "Malaysia",
        },

        sameAs: [],

        contactPoint: {
            "@type":
                "ContactPoint",

            contactType:
                "customer support",

            availableLanguage: [
                "Arabic",
                "English",
            ],
        },
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html:
                    JSON.stringify(
                        jsonLd
                    ),
            }}
        />
    );
}