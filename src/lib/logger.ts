import { env } from "@/lib/config/env";

/**
 * Centralized application logger.
 *
 * Do not use console.* anywhere else in the project.
 */

export interface Logger {
    debug(
        message: string,
        context?: unknown
    ): void;

    info(
        message: string,
        context?: unknown
    ): void;

    warn(
        message: string,
        context?: unknown
    ): void;

    error(
        message: string,
        error?: unknown
    ): void;
}

class ApplicationLogger
    implements Logger
{
    private write(
        level:
            | "debug"
            | "info"
            | "warn"
            | "error",
        message: string,
        context?: unknown
    ) {
        if (
            env.app.environment ===
            "production"
        ) {
            /*
             * Future integrations:
             * Sentry
             * Axiom
             * Logtail
             */
            return;
        }

        switch (level) {
            case "debug":
                console.debug(
                    `[DEBUG] ${message}`,
                    context
                );
                break;

            case "info":
                console.info(
                    `[INFO] ${message}`,
                    context
                );
                break;

            case "warn":
                console.warn(
                    `[WARN] ${message}`,
                    context
                );
                break;

            case "error":
                console.error(
                    `[ERROR] ${message}`,
                    context
                );
                break;
        }
    }

    debug(
        message: string,
        context?: unknown
    ) {
        this.write(
            "debug",
            message,
            context
        );
    }

    info(
        message: string,
        context?: unknown
    ) {
        this.write(
            "info",
            message,
            context
        );
    }

    warn(
        message: string,
        context?: unknown
    ) {
        this.write(
            "warn",
            message,
            context
        );
    }

    error(
        message: string,
        error?: unknown
    ) {
        this.write(
            "error",
            message,
            error
        );
    }
}

export const logger =
    new ApplicationLogger();