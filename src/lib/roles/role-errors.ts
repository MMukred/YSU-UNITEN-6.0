import type { PostgrestError } from "@supabase/supabase-js";

/**
 * Application-level role error codes.
 *
 * These abstract persistence and provider-specific
 * authorization failures from the rest of the application.
 */
export enum RoleErrorCode {
    /**
     * The requested role could not be found.
     */
    NOT_FOUND = "NOT_FOUND",

    /**
     * The current user does not have permission to
     * perform the requested operation.
     */
    FORBIDDEN = "FORBIDDEN",

    /**
     * A conflicting role assignment already exists.
     */
    CONFLICT = "CONFLICT",

    /**
     * An unexpected error occurred.
     */
    UNKNOWN = "UNKNOWN",
}

/**
 * Maps persistence provider errors into application
 * role error codes.
 */
export function mapRoleError(
    error: PostgrestError
): RoleErrorCode {
    switch (error.code) {
        case "PGRST116":
            return RoleErrorCode.NOT_FOUND;

        case "42501":
            return RoleErrorCode.FORBIDDEN;

        case "23505":
            return RoleErrorCode.CONFLICT;

        default:
            return RoleErrorCode.UNKNOWN;
    }
}

/**
 * User-facing role error messages.
 */
export const ROLE_ERROR_MESSAGES =
    Object.freeze({
        [RoleErrorCode.NOT_FOUND]:
            "The requested role could not be found.",

        [RoleErrorCode.FORBIDDEN]:
            "You don't have permission to perform this action.",

        [RoleErrorCode.CONFLICT]:
            "The role assignment already exists.",

        [RoleErrorCode.UNKNOWN]:
            "Something went wrong while processing roles.",
    } satisfies Record<
        RoleErrorCode,
        string
    >);

/**
 * Returns the localized message for a role error.
 */
export function getRoleErrorMessage(
    code: RoleErrorCode
): string {
    return (
        ROLE_ERROR_MESSAGES[
            code
            ] ??
        ROLE_ERROR_MESSAGES[
            RoleErrorCode.UNKNOWN
            ]
    );
}

/**
 * Determines whether retrying the operation
 * may succeed.
 */
export function isRecoverableRoleError(
    code: RoleErrorCode
): boolean {
    switch (code) {
        default:
            return false;
    }
}