import type { PostgrestError } from "@supabase/supabase-js";

/**
 * Application-level profile error codes.
 *
 * These codes abstract persistence-specific errors from
 * the rest of the application.
 */
export enum ProfileErrorCode {
    /**
     * The requested profile could not be found.
     */
    NOT_FOUND = "NOT_FOUND",

    /**
     * The current user does not have permission to
     * access or modify the profile.
     */
    FORBIDDEN = "FORBIDDEN",

    /**
     * A conflicting profile already exists.
     */
    CONFLICT = "CONFLICT",

    /**
     * An unexpected error occurred.
     */
    UNKNOWN = "UNKNOWN",
}

/**
 * Maps persistence provider errors into application
 * profile error codes.
 */
export function mapProfileError(
    error: PostgrestError
): ProfileErrorCode {
    switch (error.code) {
        case "PGRST116":
            return ProfileErrorCode.NOT_FOUND;

        case "42501":
            return ProfileErrorCode.FORBIDDEN;

        case "23505":
            return ProfileErrorCode.CONFLICT;

        default:
            return ProfileErrorCode.UNKNOWN;
    }
}

/**
 * User-facing profile error messages.
 */
export const PROFILE_ERROR_MESSAGES =
    Object.freeze({
        [ProfileErrorCode.NOT_FOUND]:
            "Profile not found.",

        [ProfileErrorCode.FORBIDDEN]:
            "You don't have permission to perform this action.",

        [ProfileErrorCode.CONFLICT]:
            "A conflicting profile already exists.",

        [ProfileErrorCode.UNKNOWN]:
            "Something went wrong while processing your profile.",
    } satisfies Record<
        ProfileErrorCode,
        string
    >);

/**
 * Returns the localized message for a profile error.
 */
export function getProfileErrorMessage(
    code: ProfileErrorCode
): string {
    return (
        PROFILE_ERROR_MESSAGES[
            code
            ] ??
        PROFILE_ERROR_MESSAGES[
            ProfileErrorCode.UNKNOWN
            ]
    );
}

/**
 * Determines whether an operation may succeed if
 * retried.
 */
export function isRecoverableProfileError(
    code: ProfileErrorCode
): boolean {
    switch (code) {
        default:
            return false;
    }
}