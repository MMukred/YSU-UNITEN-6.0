import type { PostgrestError } from "@supabase/supabase-js";

/**
 * Application-level permission error codes.
 *
 * These abstract persistence and provider-specific
 * authorization failures from the rest of the application.
 */
export enum PermissionErrorCode {
    /**
     * The requested permission could not be found.
     */
    NOT_FOUND = "NOT_FOUND",

    /**
     * The current user does not have permission to
     * perform the requested operation.
     */
    FORBIDDEN = "FORBIDDEN",

    /**
     * A conflicting permission assignment already exists.
     */
    CONFLICT = "CONFLICT",

    /**
     * An unexpected error occurred.
     */
    UNKNOWN = "UNKNOWN",
}

/**
 * Maps persistence provider errors into application
 * permission error codes.
 */
export function mapPermissionError(
    error: PostgrestError
): PermissionErrorCode {
    switch (error.code) {
        case "PGRST116":
            return PermissionErrorCode.NOT_FOUND;

        case "42501":
            return PermissionErrorCode.FORBIDDEN;

        case "23505":
            return PermissionErrorCode.CONFLICT;

        default:
            return PermissionErrorCode.UNKNOWN;
    }
}

/**
 * User-facing permission error messages.
 */
export const PERMISSION_ERROR_MESSAGES =
    Object.freeze({
        [PermissionErrorCode.NOT_FOUND]:
            "The requested permission could not be found.",

        [PermissionErrorCode.FORBIDDEN]:
            "You don't have permission to perform this action.",

        [PermissionErrorCode.CONFLICT]:
            "The permission assignment already exists.",

        [PermissionErrorCode.UNKNOWN]:
            "Something went wrong while processing permissions.",
    } satisfies Record<
        PermissionErrorCode,
        string
    >);

/**
 * Returns the localized message for a permission error.
 */
export function getPermissionErrorMessage(
    code: PermissionErrorCode
): string {
    return (
        PERMISSION_ERROR_MESSAGES[
            code
            ] ??
        PERMISSION_ERROR_MESSAGES[
            PermissionErrorCode.UNKNOWN
            ]
    );
}

/**
 * Determines whether retrying the operation
 * may succeed.
 */
export function isRecoverablePermissionError(
    code: PermissionErrorCode
): boolean {
    switch (code) {
        default:
            return false;
    }
}