import type { AuthError } from "@supabase/supabase-js";

/**
 * Provider-agnostic authentication error codes.
 *
 * Only these codes should leave the authentication layer.
 */
export enum AuthErrorCode {
    UNKNOWN = "UNKNOWN",

    INVALID_CREDENTIALS = "INVALID_CREDENTIALS",

    EMAIL_ALREADY_REGISTERED = "EMAIL_ALREADY_REGISTERED",

    EMAIL_NOT_CONFIRMED = "EMAIL_NOT_CONFIRMED",

    USER_NOT_FOUND = "USER_NOT_FOUND",

    NETWORK_ERROR = "NETWORK_ERROR",

    RATE_LIMITED = "RATE_LIMITED",

    FORBIDDEN = "FORBIDDEN",
}

export interface AuthServiceError {
    code: AuthErrorCode;
}

/**
 * Centralized authentication message catalog.
 *
 * This catalog is intentionally separated from provider
 * error mapping so it can easily be replaced by an i18n
 * solution in the future.
 */
export const AUTH_ERROR_MESSAGES = Object.freeze({
    [AuthErrorCode.UNKNOWN]:
        "Authentication failed. Please try again.",

    [AuthErrorCode.INVALID_CREDENTIALS]:
        "Invalid email or password.",

    [AuthErrorCode.EMAIL_ALREADY_REGISTERED]:
        "An account with this email already exists.",

    [AuthErrorCode.EMAIL_NOT_CONFIRMED]:
        "Please verify your email before signing in.",

    [AuthErrorCode.USER_NOT_FOUND]:
        "No account could be found.",

    [AuthErrorCode.NETWORK_ERROR]:
        "Unable to connect to the server. Please check your internet connection.",

    [AuthErrorCode.RATE_LIMITED]:
        "Too many requests. Please wait a few minutes before trying again.",

    [AuthErrorCode.FORBIDDEN]:
        "You are not authorized to perform this action.",
} satisfies Record<AuthErrorCode, string>);

/**
 * Returns a user-facing message for an application
 * authentication error.
 */
export function getAuthErrorMessage(
    code: AuthErrorCode
): string {
    return (
        AUTH_ERROR_MESSAGES[
            code
            ] ??
        AUTH_ERROR_MESSAGES[
            AuthErrorCode.UNKNOWN
            ]
    );
}

/**
 * Determines whether an authentication operation
 * can reasonably be retried.
 */
export function isRecoverableAuthError(
    code: AuthErrorCode
): boolean {
    switch (code) {
        case AuthErrorCode.NETWORK_ERROR:
        case AuthErrorCode.RATE_LIMITED:
            return true;

        default:
            return false;
    }
}

/**
 * Converts a provider-specific authentication error
 * into an application-level error.
 *
 * No provider-specific implementation details leave
 * this module.
 */
export function mapAuthError(
    error: AuthError
): AuthServiceError {
    if (error.status === 429) {
        return {
            code: AuthErrorCode.RATE_LIMITED,
        };
    }

    if (error.status === 403) {
        return {
            code: AuthErrorCode.FORBIDDEN,
        };
    }

    if (error.status === 0) {
        return {
            code: AuthErrorCode.NETWORK_ERROR,
        };
    }

    return {
        code: parseProviderMessage(
            error
        ),
    };
}

/**
 * Temporary compatibility layer.
 *
 * Supabase currently does not expose stable machine-readable
 * identifiers for every authentication failure.
 *
 * Message parsing is isolated here so it can be replaced
 * without affecting the rest of the application.
 */
function parseProviderMessage(
    error: AuthError
): AuthErrorCode {
    const message =
        error.message.toLowerCase();

    if (
        message.includes(
            "invalid login credentials"
        )
    ) {
        return AuthErrorCode.INVALID_CREDENTIALS;
    }

    if (
        message.includes(
            "already registered"
        )
    ) {
        return AuthErrorCode.EMAIL_ALREADY_REGISTERED;
    }

    if (
        message.includes(
            "email not confirmed"
        )
    ) {
        return AuthErrorCode.EMAIL_NOT_CONFIRMED;
    }

    if (
        message.includes(
            "user not found"
        )
    ) {
        return AuthErrorCode.USER_NOT_FOUND;
    }

    return AuthErrorCode.UNKNOWN;
}