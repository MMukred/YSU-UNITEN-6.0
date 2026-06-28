/**
 * Centralized runtime configuration.
 *
 * All environment variables must be accessed through this module.
 * The application fails fast if required configuration is missing.
 */

function required(name: keyof NodeJS.ProcessEnv): string {
    const value = process.env[name];

    if (!value || value.trim().length === 0) {
        throw new Error(
            `Missing required environment variable: ${name}`
        );
    }

    return value;
}

function optional(
    name: keyof NodeJS.ProcessEnv,
    fallback?: string
): string | undefined {
    return process.env[name] ?? fallback;
}

export const env = Object.freeze({
    app: {
        name: "YSU UNITEN",

        environment: optional(
            "NODE_ENV",
            "development"
        )!,

        siteUrl: required(
            "NEXT_PUBLIC_SITE_URL"
        ),
    },

    supabase: {
        url: required(
            "NEXT_PUBLIC_SUPABASE_URL"
        ),

        publishableKey: required(
            "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"
        ),
    },

    email: {
        resendApiKey: optional(
            "RESEND_API_KEY"
        ),
    },
});

export type Environment = typeof env;